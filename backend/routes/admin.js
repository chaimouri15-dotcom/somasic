const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../utils/db');

const JWT_SECRET = process.env.JWT_SECRET || 'somasic-dev-secret-change-me';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ChangezMoi123!';

function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Non autorisé' });
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Token invalide ou expiré' });
  }
}

/** POST /api/admin/login  { password } */
router.post('/login', (req, res) => {
  const { password } = req.body || {};
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Mot de passe incorrect' });
  }
  const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '12h' });
  res.json({ ok: true, token });
});

/** GET /api/admin/stats */
router.get('/stats', auth, async (req, res) => {
  try {
    const [contacts, devis, chats] = await Promise.all([
      db.listContacts(),
      db.listDevis(),
      db.listChatLogs(50)
    ]);
    res.json({
      ok: true,
      storage: db.isMongo() ? 'mongodb' : 'json',
      counts: {
        contacts: contacts.length,
        devis: devis.length,
        chats: chats.length
      },
      contacts,
      devis,
      chats
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/** PATCH /api/admin/status  { type: 'devis'|'contact', id, status } */
router.patch('/status', auth, async (req, res) => {
  try {
    const { type, id, status } = req.body || {};
    if (!['devis', 'contact'].includes(type) || !id || !status) {
      return res.status(400).json({ error: 'type, id et status requis' });
    }
    const updated = await db.updateStatus(type, id, status);
    if (!updated) return res.status(404).json({ error: 'Introuvable' });
    res.json({ ok: true, item: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
