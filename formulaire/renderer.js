if (window.electron) {
    document.getElementById('open-three').addEventListener('click', () => {
        window.electron.loadThreePage();  // Assurez-vous que `loadThreePage` est bien appelé
    });
} else {
    console.error('L\'objet `window.electron` n\'est pas disponible.');
}
