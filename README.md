# MQTT & RocketMQ 连通性测试工具

一个基于 Electron 和 TypeScript 开发的跨平台 MQTT 和 RocketMQ 连通性测试工具，用于快速验证 MQTT 消息的发送和接收，以及 RocketMQ 的基本操作。

## 📋 功能特性

### MQTT 功能
- ✅ 连接到 MQTT Broker（支持 TCP、TLS）
- ✅ 支持用户名密码认证
- ✅ 支持 HmacSHA1 加密密码生成
- ✅ 订阅多个主题
- ✅ 发布消息到指定主题
- ✅ 支持 QoS 0/1/2
- ✅ 支持 Retain 消息
- ✅ 实时消息显示
- ✅ 详细的运行日志
- ✅ 导出日志功能

### RocketMQ 功能
- ✅ 连接到 RocketMQ Nameserver
- ✅ 查看 Topic 列表
- ✅ 发送消息到 RocketMQ
- ✅ 实时消息显示

## 🚀 快速开始

### 安装方法

#### 方法 1：使用预编译的可执行文件
1. 下载 `output_v10` 目录中的可执行文件：
   - `MQTT-RocketMQ-Tester Setup 1.0.0.exe`（安装版）
   - `MQTT-RocketMQ-Tester-1.0.0-portable.exe`（便携版）
2. 双击运行安装或直接运行便携版

#### 方法 2：从源码构建
1. 克隆项目：
   ```bash
   git clone <repository-url>
   cd mqtt-rocketmq-tester
   ```

2. 安装依赖：
   ```bash
   npm install
   ```

3. 构建项目：
   ```bash
   npm run build
   ```

4. 运行开发版本：
   ```bash
   npm run start
   ```

5. 构建可执行文件：
   ```bash
   npm run dist
   ```

## 📖 使用指南

### MQTT 测试

#### 1. 连接配置
1. 切换到 MQTT 标签页
2. 填写以下配置：
   - **Broker 地址**：MQTT 服务器地址，格式如 `tcp://broker.emqx.io:1883`
   - **Client ID**：唯一的客户端标识符
   - **用户名**：（可选）MQTT 认证用户名
   - **密码**：（可选）MQTT 认证密码
   - **Secret Key**：（可选）HmacSHA1 加密密钥
   - **加密方式**：选择 `HmacSHA1` 或 `不加密`
   - **Keep Alive**：心跳间隔（秒）
   - **超时**：连接超时（秒）
   - **Clean Start**：是否清除会话
   - **QoS**：默认 QoS 级别

3. 点击「连接」按钮

#### 2. 订阅主题
1. 在「订阅主题」输入框中输入主题名称（如 `test`）
2. 按回车键订阅
3. 主题会显示在下方的主题列表中
4. 点击主题标签可以选择查看该主题的消息

#### 3. 发送消息
1. 在右侧消息面板的文本框中输入消息内容（支持 JSON 格式）
2. 选择 QoS 级别和 Retain 选项
3. 点击「发送」按钮
4. 消息会显示在消息列表中

### RocketMQ 测试

#### 1. 连接配置
1. 切换到 RocketMQ 标签页
2. 填写以下配置：
   - **Nameserver**：RocketMQ Nameserver 地址，格式如 `http://localhost:9876`
   - **AccessKey**：（可选）RocketMQ 访问密钥
   - **SecretKey**：（可选）RocketMQ 密钥
   - **Namespace**：命名空间（默认为 `default`）

3. 点击「连接」按钮

#### 2. 查看 Topic 列表
1. 连接成功后，点击「刷新列表」按钮
2. 系统会获取并显示可用的 Topic 列表

#### 3. 发送消息
1. 选择一个 Topic
2. 在右侧消息面板的文本框中输入消息内容
3. 点击「发送」按钮

## 📝 配置说明

### MQTT 配置项
| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| Broker 地址 | MQTT 服务器地址 | `tcp://broker.emqx.io:1883` |
| Client ID | 客户端标识符 | `mqtt_tester_001` |
| 用户名 | MQTT 认证用户名 | 无 |
| 密码 | MQTT 认证密码 | 无 |
| Secret Key | HmacSHA1 加密密钥 | 无 |
| 加密方式 | 密码加密方式 | `HmacSHA1` |
| Keep Alive | 心跳间隔（秒） | 60 |
| 超时 | 连接超时（秒） | 10 |
| Clean Start | 是否清除会话 | true |
| QoS | 默认 QoS 级别 | 0 |

### RocketMQ 配置项
| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| Nameserver | RocketMQ Nameserver 地址 | `http://localhost:9876` |
| AccessKey | RocketMQ 访问密钥 | 无 |
| SecretKey | RocketMQ 密钥 | 无 |
| Namespace | 命名空间 | `default` |

## 🔧 技术栈

- **前端**：HTML5 + CSS3 + TypeScript
- **框架**：Electron 28.3.3
- **MQTT 客户端**：mqtt.js
- **RocketMQ 客户端**：rocketmq-client-nodejs
- **构建工具**：TypeScript Compiler + electron-builder

## 📚 示例

### MQTT 测试示例

1. **连接到公共 MQTT Broker**：
   - Broker 地址：`tcp://broker.emqx.io:1883`
   - 无需用户名密码
   - 点击「连接」

2. **订阅主题**：
   - 输入 `test` 按回车
   - 主题会添加到列表

3. **发送消息**：
   - 输入消息内容：`{"msg": "Hello MQTT!"}`
   - 点击「发送」
   - 消息会显示在消息列表中

### RocketMQ 测试示例

1. **连接到本地 RocketMQ**：
   - Nameserver：`http://localhost:9876`
   - 点击「连接」

2. **查看 Topic 列表**：
   - 点击「刷新列表」
   - 系统会显示可用的 Topic

3. **发送消息**：
   - 选择一个 Topic
   - 输入消息内容
   - 点击「发送」

## 🛠️ 常见问题

### 1. 连接失败
- 检查 Broker 地址是否正确
- 检查网络连接
- 检查用户名密码是否正确
- 检查防火墙设置

### 2. 收不到消息
- 确保已订阅正确的主题
- 确保 MQTT 连接状态为「已连接」
- 检查消息发送方是否正确
- 检查 QoS 级别设置

### 3. 密码加密问题
- HmacSHA1 加密需要提供 Secret Key
- 加密密码是基于 Client ID 和 Secret Key 生成的
- 确保服务端使用相同的加密方式

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系方式

如有问题或建议，请提交 Issue 或联系项目维护者。

---

**注意**：此工具仅用于测试和开发目的，请勿在生产环境中使用。