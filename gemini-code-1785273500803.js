document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const fileInputs = document.querySelectorAll('input[type="file"]');
  const maxFileSizeMB = 5; // Taille maximale du fichier en Mo

  // 1. Contrôle de la taille des fichiers importés
  fileInputs.forEach(input => {
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const fileSizeMB = file.size / (1024 * 1024);
        if (fileSizeMB > maxFileSizeMB) {
          alert(`Le fichier "${file.name}" est trop lourd (${fileSizeMB.toFixed(1)} Mo). La taille maximale autorisée est de ${maxFileSizeMB} Mo.`);
          e.target.value = ''; // Réinitialise le champ file
        }
      }
    });
  });

  // 2. Gestion de la soumission du formulaire
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Empêche le rechargement de la page pour la démonstration

    // Récupération des valeurs saisies
    const nom = document.getElementById('nom').value.trim();
    const prenom = document.getElementById('prenom').value.trim();
    const email = document.getElementById('email').value.trim();
    const telephone = document.getElementById('telephone').value.trim();
    const optionBac = document.getElementById('option-bac').options[document.getElementById('option-bac').selectedIndex].text;

    // Validation simple du téléphone (si renseigné)
    const phoneRegex = /^\+?[0-9\s\-]{8,15}$/;
    if (telephone && !phoneRegex.test(telephone)) {
      alert("Veuillez saisir un numéro de téléphone valide (ex: +243810000000).");
      return;
    }

    // 3. Masquage du formulaire et affichage du message de confirmation
    const mainContainer = document.querySelector('main');
    mainContainer.innerHTML = `
      <div class="success-card">
        <div class="icon-check">✓</div>
        <h2>Pré-inscription envoyée avec succès !</h2>
        <p>Merci <strong>${prenom} ${nom}</strong>, votre dossier d'inscription pour la <strong>L1 Informatique</strong> a bien été enregistré.</p>
        
        <div class="summary-box">
          <h3>Récapitulatif de votre candidature :</h3>
          <ul>
            <li><strong>Email de contact :</strong> ${email}</li>
            <li><strong>Téléphone :</strong> ${telephone || 'Non renseigné'}</li>
            <li><strong>Option de provenance :</strong> ${optionBac}</li>
          </ul>
        </div>

        <p class="info-notice">Un e-mail de confirmation vous sera envoyé une fois les pièces justificatives vérifiées par le service des inscriptions.</p>

        <button onclick="window.location.reload();" class="btn-reload">Effectuer une autre inscription</button>
      </div>
    `;
  });
});