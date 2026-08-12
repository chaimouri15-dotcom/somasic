/* ==========================================================================
   Petit utilitaire de stockage fichier (JSON) — suffisant pour une démo
   ou un petit volume de demandes. Pour la production, remplacez ceci par
   une vraie base de données (PostgreSQL, MongoDB, etc.).
   ========================================================================== */

const fs = require('fs');
const path = require('path');

function readAll(fileName){
  const filePath = path.join(__dirname, '..', 'data', fileName);
  if(!fs.existsSync(filePath)) return [];
  try{
    const raw = fs.readFileSync(filePath, 'utf-8');
    return raw ? JSON.parse(raw) : [];
  }catch(err){
    console.error(`Erreur de lecture ${fileName} :`, err.message);
    return [];
  }
}

function append(fileName, entry){
  const filePath = path.join(__dirname, '..', 'data', fileName);
  const list = readAll(fileName);
  list.push({ ...entry, receivedAt: new Date().toISOString() });
  fs.writeFileSync(filePath, JSON.stringify(list, null, 2), 'utf-8');
  return list;
}

module.exports = { readAll, append };
