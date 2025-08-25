const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  listarPortas: () => ipcRenderer.invoke('listar-portas'),
  imprimirTexto: (texto) => ipcRenderer.send('imprimir-texto', texto)
});
