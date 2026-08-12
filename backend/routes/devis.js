const express = require('express');
const router = express.Router();
const db = require('../utils/db');
const { notifyDevis } = require('../utils/mailer');

/**
 * POST /api/devis
 * Body: { name, company, email, phone, domain, message }
 */
router.post('/', async (req, res) => {
  try {
    const { name, company, email, phone, domain, message } = req.body || {};

    if (!name || !company || !email || !phone) {
      return res.status(400).json({
        error: 'Champs manquants : name, company, email et phone sont obligatoires.'
      });
    }

    await db.addDevis({ name, company, email, phone, domain, message });

    try {
      await notifyDevis({ name, company, email, phone, domain, message });
    } catch (mailErr) {
      console.error('Email devis non envoyé:', mailErr.message);
    }

    res.status(201).json({
      ok: true,
      message: 'Demande de devis reçue. Notre équipe commerciale revient vers vous sous 24h ouvrées.'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
