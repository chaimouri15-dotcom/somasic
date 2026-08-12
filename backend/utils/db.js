/* ==========================================================================
   Couche de persistance : MongoDB (si MONGODB_URI) ou fichiers JSON.
   ========================================================================== */

const fs = require('fs');
const path = require('path');

let mongoose = null;
let Contact = null;
let Devis = null;
let ChatLog = null;
let useMongo = false;

const dataDir = path.join(__dirname, '..', 'data');

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
}

function readJson(fileName) {
  ensureDataDir();
  const filePath = path.join(dataDir, fileName);
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error(`Erreur lecture ${fileName}:`, err.message);
    return [];
  }
}

function writeJson(fileName, list) {
  ensureDataDir();
  const filePath = path.join(dataDir, fileName);
  fs.writeFileSync(filePath, JSON.stringify(list, null, 2), 'utf-8');
}

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('ℹ️  Pas de MONGODB_URI → stockage JSON (dossier backend/data/)');
    useMongo = false;
    return;
  }

  try {
    mongoose = require('mongoose');
    await mongoose.connect(uri);
    useMongo = true;

    const contactSchema = new mongoose.Schema({
      name: String,
      email: String,
      subject: String,
      message: String,
      receivedAt: { type: Date, default: Date.now },
      status: { type: String, default: 'nouveau' }
    });

    const devisSchema = new mongoose.Schema({
      name: String,
      company: String,
      email: String,
      phone: String,
      domain: String,
      message: String,
      receivedAt: { type: Date, default: Date.now },
      status: { type: String, default: 'nouveau' }
    });

    const chatSchema = new mongoose.Schema({
      message: String,
      lang: String,
      reply: String,
      source: String,
      receivedAt: { type: Date, default: Date.now }
    });

    Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);
    Devis = mongoose.models.Devis || mongoose.model('Devis', devisSchema);
    ChatLog = mongoose.models.ChatLog || mongoose.model('ChatLog', chatSchema);

    console.log('✅ MongoDB connecté');
  } catch (err) {
    console.error('❌ MongoDB indisponible, fallback JSON :', err.message);
    useMongo = false;
  }
}

async function addContact(entry) {
  const doc = { ...entry, receivedAt: new Date().toISOString(), status: 'nouveau' };
  if (useMongo) {
    const created = await Contact.create(doc);
    return created.toObject();
  }
  const list = readJson('messages.json');
  list.push(doc);
  writeJson('messages.json', list);
  return doc;
}

async function addDevis(entry) {
  const doc = { ...entry, receivedAt: new Date().toISOString(), status: 'nouveau' };
  if (useMongo) {
    const created = await Devis.create(doc);
    return created.toObject();
  }
  const list = readJson('devis.json');
  list.push(doc);
  writeJson('devis.json', list);
  return doc;
}

async function addChatLog(entry) {
  const doc = { ...entry, receivedAt: new Date().toISOString() };
  if (useMongo) {
    await ChatLog.create(doc);
    return;
  }
  const list = readJson('chat-logs.json');
  list.push(doc);
  writeJson('chat-logs.json', list);
}

async function listContacts() {
  if (useMongo) return Contact.find().sort({ receivedAt: -1 }).lean();
  return readJson('messages.json').reverse();
}

async function listDevis() {
  if (useMongo) return Devis.find().sort({ receivedAt: -1 }).lean();
  return readJson('devis.json').reverse();
}

async function listChatLogs(limit = 100) {
  if (useMongo) return ChatLog.find().sort({ receivedAt: -1 }).limit(limit).lean();
  return readJson('chat-logs.json').reverse().slice(0, limit);
}

async function updateStatus(type, id, status) {
  if (useMongo) {
    const Model = type === 'devis' ? Devis : Contact;
    return Model.findByIdAndUpdate(id, { status }, { new: true }).lean();
  }
  // JSON : id = index ou receivedAt
  const file = type === 'devis' ? 'devis.json' : 'messages.json';
  const list = readJson(file);
  const idx = list.findIndex((x, i) => String(i) === String(id) || x.receivedAt === id);
  if (idx >= 0) {
    list[idx].status = status;
    writeJson(file, list);
    return list[idx];
  }
  return null;
}

function isMongo() {
  return useMongo;
}

module.exports = {
  connect,
  addContact,
  addDevis,
  addChatLog,
  listContacts,
  listDevis,
  listChatLogs,
  updateStatus,
  isMongo
};
