// Script simple pour le bouton de test
document.addEventListener('DOMContentLoaded', () => {
    const actionBtn = document.getElementById('action-btn');
    
    if (actionBtn) {
        actionBtn.addEventListener('click', () => {
            alert('Le test fonctionne ! Le bouton a été cliqué.');
            console.log('Bouton cliqué avec succès.');
        });
    }
});
