document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('#book-a-table .php-email-form');
  const button = form.querySelector('button.aboutBtn');

  button.addEventListener('click', async function (e) {
    e.preventDefault();

    // Récupération des valeurs
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const date = form.querySelector('[name="date"]').value;
    const time = form.querySelector('[name="time"]').value;
    const people = form.querySelector('[name="people"]').value;
    const message = form.querySelector('[name="message"]').value.trim();
    const website = form.querySelector('[name="website"]')?.value || '';

    // Validation simple
    if (!name || !email || !phone || !date || !time || !people) {
      showAlert('Veuillez remplir tous les champs obligatoires.', 'danger');
      return;
    }

    // Désactivation temporaire du bouton
    button.disabled = true;

    try {
      // 👉 sur Vercel, pas de localhost, juste /api/...
      const response = await fetch("/api/book-a-table", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, date, time, people, message, website })
      });

      const data = await response.json();

      if (data.success) {
        showAlert('✅ Votre réservation a bien été envoyée !', 'success');
        form.reset();
      } else {
        showAlert(data.error || "❌ Une erreur s'est produite.", 'danger');
      }
    } catch (error) {
      console.error("Erreur réseau:", error);
      showAlert("❌ Impossible d'envoyer la réservation.", 'danger');
    } finally {
      button.disabled = false;
    }
  });

  function showAlert(message, type) {
    let alert = document.querySelector('#book-a-table .form-alert');
    if (!alert) {
      alert = document.createElement('div');
      alert.className = 'form-alert alert alert-' + type;
      form.prepend(alert);
    }
    alert.textContent = message;
    alert.className = 'form-alert alert alert-' + type;
    setTimeout(() => { alert.remove(); }, 5000);
  }
});
