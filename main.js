import { app, BrowserWindow, ipcMain } from 'electron';
import { SerialPort } from 'serialport';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolver __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    },
    contextIsolation: true,
  nodeIntegration: false
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

// Listar portas
ipcMain.handle('listar-portas', async () => {
  const portas = await SerialPort.list();
  return portas.map(p => p.path);
});

// Imprimir texto
ipcMain.on('imprimir-texto', (event, texto) => {
  const printWin = new BrowserWindow({ show: false });
  printWin.loadURL(`data:text/html,<pre>${texto}</pre>`);
  printWin.webContents.on('did-finish-load', () => {
    printWin.webContents.print({ silent: false });
  });
});
