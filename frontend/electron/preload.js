const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  saveBill: (data) =>
    ipcRenderer.invoke("save-bill", data),
});