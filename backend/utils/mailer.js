/* ==========================================================================
   Envoi d'emails via Nodemailer (SMTP).
   Si SMTP n'est pas configuré, les emails sont simplement loggés en console.
   ========================================================================== */

const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
  return transporter;
}

async function sendMail({ to, subject, text, html, replyTo }) {
  const from = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER || 'noreply@somasic.com';
  const target = to || process.env.CONTACT_TO_EMAIL || 'qualite@somasic.com';

  const transport = getTransporter();
  if (!transport) {
    console.log('📧 [EMAIL SIMULÉ — SMTP non configuré]');
    console.log(`   To: ${target}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Body: ${text?.slice(0, 200)}...`);
    return { simulated: true };
  }

  const info = await transport.sendMail({
    from,
    to: target,
    subject,
    text,
    html,
    replyTo
  });
  console.log('📧 Email envoyé:', info.messageId);
  return info;
}

async function notifyContact({ name, email, subject, message }) {
  return sendMail({
    subject: `[Site SOMASIC] Contact — ${subject || 'Nouveau message'}`,
    replyTo: email,
    text: `Nouveau message de contact\n\nNom: ${name}\nEmail: ${email}\nSujet: ${subject || '-'}\n\n${message}`,
    html: `
      <h2>Nouveau message de contact</h2>
      <p><strong>Nom :</strong> ${name}</p>
      <p><strong>Email :</strong> <a href="mailto:${email}">${email}</a></p>
      <p><strong>Sujet :</strong> ${subject || '-'}</p>
      <hr>
      <p>${(message || '').replace(/\n/g, '<br>')}</p>
    `
  });
}

async function notifyDevis({ name, company, email, phone, domain, message }) {
  return sendMail({
    subject: `[Site SOMASIC] Demande de devis — ${company}`,
    replyTo: email,
    text: `Nouvelle demande de devis\n\nNom: ${name}\nSociété: ${company}\nEmail: ${email}\nTéléphone: ${phone}\nDomaine: ${domain || '-'}\n\n${message || ''}`,
    html: `
      <h2>Nouvelle demande de devis</h2>
      <p><strong>Nom :</strong> ${name}</p>
      <p><strong>Société :</strong> ${company}</p>
      <p><strong>Email :</strong> <a href="mailto:${email}">${email}</a></p>
      <p><strong>Téléphone :</strong> <a href="tel:${phone}">${phone}</a></p>
      <p><strong>Domaine :</strong> ${domain || '-'}</p>
      <hr>
      <p>${(message || '').replace(/\n/g, '<br>')}</p>
    `
  });
}

module.exports = { sendMail, notifyContact, notifyDevis };
