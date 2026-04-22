import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { MqttTester } from './mqttTester';
import { RocketMqTester } from './rocketMqTester';

let mainWindow: BrowserWindow | null = null;
let mqttTester: MqttTester | null = null;
let rocketMqTester: RocketMqTester | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile('dist/index.html');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

function sendLog(message: string) {
  if (mainWindow) {
    mainWindow.webContents.send('log', message);
  }
}

mqttTester = new MqttTester(sendLog);
rocketMqTester = new RocketMqTester(sendLog);

ipcMain.handle('mqtt:connect', async (_, config) => {
  return mqttTester?.connect(config) || { success: false, message: 'MQTT tester not initialized' };
});

ipcMain.handle('mqtt:disconnect', async () => {
  return mqttTester?.disconnect() || { success: false, message: 'MQTT tester not initialized' };
});

ipcMain.handle('mqtt:send', async (_, topic, message, qos = 0, retain = false) => {
  return mqttTester?.send(topic, message, qos, retain) || { success: false, message: 'MQTT tester not initialized' };
});

ipcMain.handle('mqtt:subscribe', async (_, topic) => {
  return mqttTester?.subscribe(topic) || { success: false, message: 'MQTT tester not initialized' };
});

ipcMain.handle('rocketmq:connect', async (_, config) => {
  return rocketMqTester?.connect(config) || { success: false, message: 'RocketMQ tester not initialized' };
});

ipcMain.handle('rocketmq:disconnect', async () => {
  return rocketMqTester?.disconnect() || { success: false, message: 'RocketMQ tester not initialized' };
});

ipcMain.handle('rocketmq:send', async (_, topic, message) => {
  return rocketMqTester?.send(topic, message) || { success: false, message: 'RocketMQ tester not initialized' };
});

ipcMain.handle('rocketmq:list', async () => {
  return rocketMqTester?.listTopics() || { success: false, message: 'RocketMQ tester not initialized' };
});
