# SOMASIC — Application Web & Mobile v2 (version renforcée)

Application marketing professionnelle pour **SOMASIC**, laboratoire marocain de métrologie et d'étalonnage industriel accrédité **ISO/CEI 17025** (COFRAC n° 2-1635 et portées associées), basé à Casablanca depuis 1998.

## Améliorations v2 (par rapport à la démo)

| Fonctionnalité | Statut |
|----------------|--------|
| Base de données MongoDB (optionnelle) | ✅ avec fallback JSON |
| Envoi d'emails SMTP (Nodemailer) | ✅ |
| Chatbot branché sur Grok (xAI) | ✅ si clé API |
| Back-office admin (devis / contacts / chats) | ✅ `/admin.html` |
| Section témoignages clients | ✅ |
| Coordonnées alignées COFRAC | ✅ |

## Structure

```
somasic-app-pro/
├── frontend/          → site + PWA + admin.html
├── backend/
│   ├── server.js
│   ├── routes/        → contact, devis, chat, admin
│   ├── utils/         → db.js (Mongo/JSON), mailer.js
│   └── data/          → fallback JSON si pas de MongoDB
└── docs/
```

## Démarrage local

```bash
cd backend
npm install
cp .env.example .env
# Éditez .env (au minimum ADMIN_PASSWORD)
npm start
```

Ouvrir :
- Site : http://localhost:4000/index.html
- Admin : http://localhost:4000/admin.html

## Configuration importante (.env)

- `ADMIN_PASSWORD` — mot de passe du back-office
- `JWT_SECRET` — clé de signature des tokens
- `SMTP_*` — pour recevoir les devis/messages par email
- `XAI_API_KEY` — pour un chatbot plus intelligent
- `MONGODB_URI` — pour une vraie base de données (sinon JSON)

## Déploiement

Voir `docs/GUIDE-DEPLOIEMENT.md`.

En production :
1. Définir toutes les variables d'environnement
2. Utiliser MongoDB (Atlas gratuit possible)
3. Configurer un SMTP réel
4. Changer `ADMIN_PASSWORD` et `JWT_SECRET`
5. Servir le frontend en HTTPS (obligatoire pour la PWA)

## Coordonnées vérifiées (sources publiques COFRAC / site)

- **Adresse** : Local 2ème étage — N°23 Lotissement Mauritania, Q. Industriel Sidi Bernoussi, Casablanca
- **Tél** : +212 5 22 35 80 09 / 10
- **Email** : qualite@somasic.com
- **Accréditation** : COFRAC 2-1635 (Température) et portées associées (pression, masse…)

Vérifiez toujours ces informations auprès de SOMASIC avant mise en ligne.
