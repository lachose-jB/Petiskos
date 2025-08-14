// contact-mail.cjs
const nodemailer = require('nodemailer');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3002;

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

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message, website } = req.body;

  // Protection anti-spam (honeypot)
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
    console.log('Email envoyé:', info.messageId);
    res.json({ success: true, message: 'Votre message a bien été envoyé. Nous vous répondrons rapidement.' });
  } catch (error) {
    console.error('Erreur envoi email:', error);
    res.json({ success: false, error: "Erreur lors de l'envoi de l'e-mail. Merci de réessayer plus tard." });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur contact démarré sur http://localhost:${PORT}`);
});
