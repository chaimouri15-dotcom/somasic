/* ==========================================================================
   SOMASIC — Serveur API backend v2 (pro)
   Contact, devis, chatbot IA, admin, emails, MongoDB optionnel.
   ========================================================================== */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./utils/db');

const contactRoute = require('./routes/contact');
const devisRoute = require('./routes/devis');
const chatRoute = require('./routes/chat');
const adminRoute = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: process.env.CORS_ORIGIN || true }));
app.use(express.json({ limit: '1mb' }));

app.use('/api/contact', contactRoute);
app.use('/api/devis', devisRoute);
app.use('/api/chat', chatRoute);
app.use('/api/admin', adminRoute);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'somasic-backend',
    version: '2.0.0',
    storage: db.isMongo() ? 'mongodb' : 'json',
    time: new Date().toISOString()
  });
});

const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');
app.use(express.static(FRONTEND_DIR));

async function start() {
  await db.connect();
  app.listen(PORT, () => {
    console.log(`✅ API SOMASIC v2 sur http://localhost:${PORT}`);
    console.log(`   Site : http://localhost:${PORT}/index.html`);
    console.log(`   Admin: http://localhost:${PORT}/admin.html`);
  });
}

start().catch(err => {
  console.error('Démarrage impossible:', err);
  process.exit(1);
});
