const express = require('express');
const router = express.Router();
const db = require('../utils/db');
const { notifyContact } = require('../utils/mailer');

/**
 * POST /api/contact
 * Body: { name, email, subject, message }
 */
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Champs manquants : name, email et message sont obligatoires.'
      });
    }

    await db.addContact({ name, email, subject, message });

    try {
      await notifyContact({ name, email, subject, message });
    } catch (mailErr) {
      console.error('Email contact non envoyé:', mailErr.message);
    }

    res.status(201).json({ ok: true, message: 'Message reçu, merci.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
