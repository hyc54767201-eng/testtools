import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  mqtt: {
    connect: (config: any) => ipcRenderer.invoke('mqtt:connect', config),
    disconnect: () => ipcRenderer.invoke('mqtt:disconnect'),
    send: (topic: string, message: string, qos?: number, retain?: boolean) => 
      ipcRenderer.invoke('mqtt:send', topic, message, qos, retain),
    subscribe: (topic: string) => ipcRenderer.invoke('mqtt:subscribe', topic)
  },
  rocketmq: {
    connect: (config: any) => ipcRenderer.invoke('rocketmq:connect', config),
    disconnect: () => ipcRenderer.invoke('rocketmq:disconnect'),
    send: (topic: string, message: string) => ipcRenderer.invoke('rocketmq:send', topic, message),
    list: () => ipcRenderer.invoke('rocketmq:list')
  },
  onLog: (callback: (log: string) => void) => {
    ipcRenderer.on('log', (_event, log: string) => callback(log));
  }
});
