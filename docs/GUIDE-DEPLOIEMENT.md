# Guide de déploiement — SOMASIC v2

## 1. Préparation

```bash
cd backend
npm install
cp .env.example .env
```

Remplir dans `.env` :
- `ADMIN_PASSWORD` (fort)
- `JWT_SECRET` (chaîne longue aléatoire)
- `CORS_ORIGIN` = URL exacte du frontend
- `SMTP_*` pour les emails
- `MONGODB_URI` (recommandé)
- `XAI_API_KEY` (optionnel)

Vider `backend/data/*.json` avant production.

## 2. Frontend

Hébergement statique : Netlify, Vercel, GitHub Pages, ou FTP.

Ajouter dans `index.html` et `admin.html` :
```html
<script>window.SOMASIC_API_BASE = "https://api.votredomaine.com";</script>
```

HTTPS obligatoire (PWA).

## 3. Backend

Railway, Render, Fly.io ou VPS Node.js.

Variables d'environnement = contenu du `.env`.

## 4. PWA mobile

Une fois en HTTPS :
- Android Chrome → « Ajouter à l'écran d'accueil »
- iPhone Safari → Partager → « Sur l'écran d'accueil »

## 5. App native (optionnel)

Capacitor ou Bubblewrap — voir README original.

## 6. Sécurité admin

- Changez immédiatement `ADMIN_PASSWORD` et `JWT_SECRET`
- Ne partagez jamais le token JWT
- En production, limitez le rate-limit sur `/api/admin/login`
