const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
    openThreeWindow: () => ipcRenderer.send('open-three-window'),
    loadThreePage: () => ipcRenderer.send('load-three-page')  // Vérifiez que cette méthode est correctement définie
});
