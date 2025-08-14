// assets/js/contact-form.js

document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.php-email-form');
  const submitButton = form.querySelector('button.submit');

  submitButton.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Récupération des valeurs
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const subject = form.querySelector('#subject').value.trim();
    const message = form.querySelector('#message').value.trim();
    const honeypot = form.querySelector('#website').value.trim(); // Champ anti-spam

    // Validation du honeypot
    if (honeypot !== '') {
      console.log('Spam detected - honeypot triggered');
      showAlert('Votre message a été envoyé avec succès!', 'success'); // Message leurre
      form.reset();
      return;
    }

    // Validation des champs requis
    if (!name || !email || !subject || !message) {
      showAlert('Veuillez remplir tous les champs obligatoires.', 'error');
      return;
    }

    // Validation de l'email
    if (!validateEmail(email)) {
      showAlert('Veuillez entrer une adresse email valide.', 'error');
      return;
    }

    // Protection contre les injections
    if (detectMaliciousInput(name) || detectMaliciousInput(subject) || detectMaliciousInput(message)) {
      showAlert('Certains caractères ne sont pas autorisés dans votre message.', 'error');
      return;
    }

    // Envoi du formulaire
    sendFormData({
      name: sanitizeInput(name),
      email: sanitizeInput(email),
      subject: sanitizeInput(subject),
      message: sanitizeInput(message)
    });
  });

  // Fonctions utilitaires
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function detectMaliciousInput(input) {
    const maliciousPatterns = [
      /<script\b[^>]*>/i,
      /<\/script\b[^>]*>/i,
      /onload\s*=/i,
      /onerror\s*=/i,
      /javascript\s*:/i,
      /eval\s*\(/i,
      /document\./i,
      /window\./i,
      /alert\s*\(/i,
      /<\?php/i,
      /<\?=/i
    ];
    return maliciousPatterns.some(pattern => pattern.test(input));
  }

  function sanitizeInput(input) {
    return input
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/'/g, '&#39;')
      .replace(/"/g, '&quot;');
  }

  function sendFormData(data) {
    // Afficher un indicateur de chargement
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Envoi en cours...';

    // Envoi AJAX
    fetch('http://localhost:3001/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: JSON.stringify(data)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      if (data.success) {
        showAlert('Votre message a bien été envoyé ! Nous vous répondrons dès que possible.', 'success');
        form.reset();
      } else {
        showAlert(data.error || "Une erreur s'est produite lors de l'envoi.", 'error');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      showAlert("Une erreur réseau s'est produite. Veuillez réessayer plus tard.", 'error');
    })
    .finally(() => {
      submitButton.disabled = false;
      submitButton.textContent = 'Envoyer';
    });
  }

  function showAlert(message, type) {
    // Supprimer les anciennes alertes
    const oldAlert = form.querySelector('.alert');
    if (oldAlert) oldAlert.remove();

    // Créer la nouvelle alerte
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} mt-3`;
    alertDiv.textContent = message;
    alertDiv.setAttribute('role', 'alert');

    // Insérer avant le bouton submit
    const buttonContainer = form.querySelector('.text-center');
    form.insertBefore(alertDiv, buttonContainer);

    // Supprimer après 5 secondes
    setTimeout(() => {
      alertDiv.remove();
    }, 5000);
  }
});