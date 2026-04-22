import * as mqtt from 'mqtt';
import crypto from 'crypto';

export interface MqttConfig {
  brokerUrl: string;
  clientId: string;
  username?: string;
  password?: string;
  secretKey?: string;
  encrypt?: string;
  keepalive?: number;
  timeout?: number;
  clean?: boolean;
  qos?: number;
}

export interface MqttResult {
  success: boolean;
  message: string;
}

export class MqttTester {
  private client: mqtt.MqttClient | null = null;
  private connected: boolean = false;
  private sendLog: (message: string) => void;

  constructor(sendLog: (message: string) => void) {
    this.sendLog = sendLog;
  }

  private generatePassword(clientId: string, secretKey: string): string {
    try {
      const hmac = crypto.createHmac('sha1', secretKey);
      hmac.update(clientId);
      return hmac.digest('base64');
    } catch (error: any) {
      this.sendLog(`[ERROR] 生成加密密码失败: ${error.message}`);
      return '';
    }
  }

  async connect(config: MqttConfig): Promise<MqttResult> {
    try {
      this.sendLog('[INFO] 开始连接 MQTT 服务器...');
      this.sendLog(`[DEBUG] 连接参数: ${JSON.stringify(config)}`);

      const options: mqtt.IClientOptions = {
        clientId: config.clientId,
        username: config.username,
        password: config.password,
        keepalive: config.keepalive || 60,
        connectTimeout: (config.timeout || 10) * 1000,
        clean: config.clean !== false,
        protocolVersion: 4
      };

      if (config.encrypt === 'hmacsha1' && config.secretKey) {
        const encryptedPassword = this.generatePassword(config.clientId, config.secretKey);
        options.password = encryptedPassword;
        this.sendLog(`[INFO] 使用 HmacSHA1 加密密码`);
      } else if (config.password) {
        options.password = config.password;
        this.sendLog(`[INFO] 使用明文密码`);
      }

      this.client = mqtt.connect(config.brokerUrl, options);

      return new Promise((resolve) => {
        let timeoutId: NodeJS.Timeout;

        this.client?.on('connect', () => {
          clearTimeout(timeoutId);
          this.connected = true;
          this.sendLog('[SUCCESS] MQTT 连接成功');
          
          this.client?.on('message', (topic, message) => {
            const payload = message.toString();
            this.sendLog(`[RECV] 收到消息[${topic}]: ${payload}`);
            this.sendLog(`[INFO] 收到消息[${JSON.stringify({ topic, payload })}]`);
          });

          this.client?.on('error', (error) => {
            this.sendLog(`[ERROR] MQTT 错误: ${error.message}`);
          });

          this.client?.on('reconnect', () => {
            this.sendLog('[INFO] MQTT 正在重连...');
          });

          this.client?.on('close', () => {
            this.connected = false;
            this.sendLog('[INFO] MQTT 连接已关闭');
          });

          resolve({ success: true, message: '连接成功' });
        });

        this.client?.on('error', (error) => {
          clearTimeout(timeoutId);
          this.sendLog(`[ERROR] MQTT 连接失败: ${error.message}`);
          resolve({ success: false, message: error.message });
        });

        timeoutId = setTimeout(() => {
          this.client?.end();
          this.sendLog('[ERROR] MQTT 连接超时');
          resolve({ success: false, message: '连接超时' });
        }, (config.timeout || 10) * 1000);
      });
    } catch (error: any) {
      this.sendLog(`[ERROR] 连接异常: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  async disconnect(): Promise<MqttResult> {
    try {
      if (this.client) {
        await new Promise((resolve) => {
          this.client?.end(false, () => {
            this.connected = false;
            this.sendLog('[INFO] MQTT 已断开连接');
            resolve(null);
          });
        });
        this.client = null;
      }
      return { success: true, message: '断开成功' };
    } catch (error: any) {
      this.sendLog(`[ERROR] 断开异常: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  async send(topic: string, message: string, qos: 0 | 1 | 2 = 0, retain: boolean = false): Promise<MqttResult> {
    try {
      if (!this.client || !this.connected) {
        return { success: false, message: 'MQTT 未连接' };
      }

      this.sendLog(`[INFO] 发送消息到: ${topic}, QoS: ${qos}, Retain: ${retain}`);
      this.sendLog(`[DEBUG] 消息内容: ${message}`);

      return new Promise((resolve) => {
        this.client?.publish(topic, message, { qos, retain }, (error) => {
          if (error) {
            this.sendLog(`[ERROR] 发送失败: ${error.message}`);
            resolve({ success: false, message: error.message });
          } else {
            this.sendLog('[SUCCESS] 发送成功');
            resolve({ success: true, message: '发送成功' });
          }
        });
      });
    } catch (error: any) {
      this.sendLog(`[ERROR] 发送异常: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  async subscribe(topic: string, qos: 0 | 1 | 2 = 0): Promise<MqttResult> {
    try {
      if (!this.client || !this.connected) {
        return { success: false, message: 'MQTT 未连接' };
      }

      this.sendLog(`[INFO] 订阅主题: ${topic}, QoS: ${qos}`);

      return new Promise((resolve) => {
        // @ts-ignore - noLocal is a valid option in MQTT protocol
        this.client?.subscribe(topic, { qos, noLocal: false }, (error) => {
          if (error) {
            this.sendLog(`[ERROR] 订阅失败: ${error.message}`);
            resolve({ success: false, message: error.message });
          } else {
            this.sendLog('[SUCCESS] 订阅成功');
            resolve({ success: true, message: '订阅成功' });
          }
        });
      });
    } catch (error: any) {
      this.sendLog(`[ERROR] 订阅异常: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  isConnected(): boolean {
    return this.connected;
  }
}
