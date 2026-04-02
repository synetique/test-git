const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const url = require('url');

let mainWindow;  // Assurez-vous que `mainWindow` est déclaré et utilisé

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),  // Assurez-vous que le chemin est correct
            contextIsolation: true,
            nodeIntegration: false,
        }
    });

    mainWindow.loadURL(url.format({
        pathname: path.join(__dirname, 'one.html'),
        protocol: 'file:',
        slashes: true
    }));

    mainWindow.webContents.openDevTools();  // Optionnel pour le débogage
    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    // Écouter le message IPC `load-three-page`
    ipcMain.on('load-three-page', () => {
        if (mainWindow) {
            mainWindow.loadURL(url.format({
                pathname: path.join(__dirname, 'three.html'),
                protocol: 'file:',
                slashes: true
            }));
        }
    });
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
