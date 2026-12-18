const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function criarJanela() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: 'Simulador TV Analógica RF (1993)',
    icon: path.join(__dirname, 'icone.ico'),
    autoHideMenuBar: true,
    backgroundColor: '#050505',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');
}

ipcMain.on('sair-app', () => {
  app.quit();
});

app.whenReady().then(criarJanela);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
