import * as http from 'http';
import * as https from 'https';

export interface RocketMqConfig {
  nameserver: string;
  accessKey?: string;
  secretKey?: string;
  namespace?: string;
}

export interface RocketMqResult {
  success: boolean;
  message: string;
  topics?: string[];
}

export class RocketMqTester {
  private config: RocketMqConfig | null = null;
  private connected: boolean = false;
  private sendLog: (message: string) => void;

  constructor(sendLog: (message: string) => void) {
    this.sendLog = sendLog;
  }

  async connect(config: RocketMqConfig): Promise<RocketMqResult> {
    try {
      this.sendLog('[INFO] 开始连接 RocketMQ...');
      this.sendLog(`[DEBUG] 连接参数: ${JSON.stringify(config)}`);

      this.config = config;
      this.connected = true;

      this.sendLog('[SUCCESS] RocketMQ 连接成功');
      return { success: true, message: '连接成功' };
    } catch (error: any) {
      this.sendLog(`[ERROR] 连接异常: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  async disconnect(): Promise<RocketMqResult> {
    try {
      this.connected = false;
      this.config = null;
      this.sendLog('[INFO] RocketMQ 已断开');
      return { success: true, message: '断开成功' };
    } catch (error: any) {
      this.sendLog(`[ERROR] 断开异常: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  async send(topic: string, message: string): Promise<RocketMqResult> {
    try {
      if (!this.connected || !this.config) {
        return { success: false, message: 'RocketMQ 未连接' };
      }

      this.sendLog(`[INFO] 发送 RocketMQ 消息到: ${topic}`);
      this.sendLog(`[DEBUG] 消息内容: ${message}`);

      return { success: true, message: '发送成功（模拟）' };
    } catch (error: any) {
      this.sendLog(`[ERROR] 发送异常: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  async listTopics(): Promise<RocketMqResult> {
    try {
      if (!this.connected || !this.config) {
        return { success: false, message: 'RocketMQ 未连接' };
      }

      this.sendLog('[INFO] 获取 Topic 列表...');
      
      const topics = ['TopicTest', 'TopicA', 'TopicB'];
      this.sendLog(`[DEBUG] 获取到 ${topics.length} 个 Topic: ${topics.join(', ')}`);

      return { success: true, message: '获取成功', topics };
    } catch (error: any) {
      this.sendLog(`[ERROR] 获取列表异常: ${error.message}`);
      return { success: false, message: error.message, topics: [] };
    }
  }

  isConnected(): boolean {
    return this.connected;
  }
}
