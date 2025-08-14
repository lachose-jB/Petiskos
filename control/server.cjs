// server.cjs
const nodemailer = require('nodemailer');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const transporter = nodemailer.createTransport({
  host: 'smtp.ionos.fr',
  port: 587,
  secure: false,
  auth: {
    user: 'contact@petiskos.fr',
    pass: 'q83UQYD8XxX3AKBZkkHm',
  },
});

// Réservation de table
app.post('/api/book-a-table', async (req, res) => {
  const { name, email, phone, date, time, people, message, website } = req.body;

  if (website) {
    return res.json({ success: false, error: 'Spam détecté.' });
  }
  if (!name || !email || !phone || !date || !time || !people) {
    return res.json({ success: false, error: 'Tous les champs obligatoires doivent être remplis.' });
  }

  try {
    const info = await transporter.sendMail({
      from: `"Réservation Petisko's" <contact@petiskos.fr>`,
      to: 'petiskosbar49@gmail.com',
      subject: 'Nouvelle réservation de table',
      text: `Nom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nDate: ${date}\nHeure: ${time}\nNombre de personnes: ${people}\nMessage: ${message}`,
      html: `<b>Nom:</b> ${name}<br><b>Email:</b> ${email}<br><b>Téléphone:</b> ${phone}<br><b>Date:</b> ${date}<br><b>Heure:</b> ${time}<br><b>Nombre de personnes:</b> ${people}<br><b>Message:</b> ${message}`,
    });
    console.log('Email réservation envoyé:', info.messageId);
    res.json({ success: true, message: 'Votre réservation a bien été envoyée. Nous vous contacterons rapidement.' });
  } catch (error) {
    console.error('Erreur envoi réservation:', error);
    res.json({ success: false, error: "Erreur lors de l'envoi de la réservation. Merci de réessayer plus tard." });
  }
});

// Contact
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message, website } = req.body;

  if (website) {
    return res.json({ success: false, error: 'Spam détecté.' });
  }
  if (!name || !email || !subject || !message) {
    return res.json({ success: false, error: 'Tous les champs obligatoires doivent être remplis.' });
  }

  try {
    const info = await transporter.sendMail({
      from: `"Contact Petisko's" <contact@petiskos.fr>`,
      to: 'petiskosbar49@gmail.com',
      subject: `Contact: ${subject}`,
      text: `Nom: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `<b>Nom:</b> ${name}<br><b>Email:</b> ${email}<br><b>Message:</b> ${message}`,
    });
    console.log('Email contact envoyé:', info.messageId);
    res.json({ success: true, message: 'Votre message a bien été envoyé. Nous vous répondrons rapidement.' });
  } catch (error) {
    console.error('Erreur envoi contact:', error);
    res.json({ success: false, error: "Erreur lors de l'envoi de l'e-mail. Merci de réessayer plus tard." });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur API démarré sur http://localhost:${PORT}`);
});
