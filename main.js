// Lab Animaciones · ventana de escritorio (Electron). Todo funciona sin internet.
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

function crearVentana() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1000,
    minHeight: 640,
    title: 'Lab Animaciones',
    backgroundColor: '#0d0f14',
    icon: path.join(__dirname, 'app', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
    },
  });

  // Bloquea cualquier intento de navegar fuera de la app (sin internet = sin distracciones)
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) e.preventDefault();
  });

  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

Menu.setApplicationMenu(null);
app.whenReady().then(crearVentana);
app.on('window-all-closed', () => app.quit());
