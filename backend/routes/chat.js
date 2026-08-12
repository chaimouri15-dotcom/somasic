const express = require('express');
const router = express.Router();
const db = require('../utils/db');

const GENERIC_REPLY = {
  fr: "Merci pour votre message. Pour une réponse précise et rapide, contactez-nous : qualite@somasic.com ou +212 5 22 35 80 09, ou remplissez le formulaire de devis.",
  ar: "شكرًا لرسالتكم. للحصول على إجابة دقيقة، تواصلوا معنا: qualite@somasic.com أو +212 5 22 35 80 09، أو عبّئوا استمارة عرض السعر.",
  en: "Thanks for your message. For a precise answer, contact us: qualite@somasic.com or +212 5 22 35 80 09, or fill out the quote form."
};

router.post('/', async (req, res) => {
  try {
    const { message, lang } = req.body || {};
    const safeLang = ['fr', 'ar', 'en'].includes(lang) ? lang : 'fr';

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Le champ "message" est requis.' });
    }

    // MODE IA — Grok (xAI) activé si XAI_API_KEY est défini
    if (process.env.XAI_API_KEY) {
      try {
        const systemPrompt = `Tu es l'assistant marketing du site SOMASIC, laboratoire marocain de métrologie et d'étalonnage industriel, accrédité ISO/CEI 17025 (COFRAC n° 2-1635, 2-1708, 2-1709, 2-1710…), basé à Casablanca (Lot. Mauritania, Q. Industriel Sidi Bernoussi) depuis 1998.
Domaines : température, pression, masse/pesage, dimensionnel, électricité, humidité, force, volume/débit.
Réponds UNIQUEMENT en te basant sur ces faits, de façon concise (3 phrases max), dans la langue demandée (code: ${safeLang}).
Invite à contacter qualite@somasic.com ou +212 5 22 35 80 09 / 10, ou à remplir le formulaire de devis si la question dépasse tes connaissances.
N'invente pas de prix ni de délais précis.`;

        const response = await fetch('https://api.x.ai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.XAI_API_KEY}`
          },
          body: JSON.stringify({
            model: process.env.XAI_MODEL || 'grok-3',
            max_tokens: 300,
            temperature: 0.4,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: message }
            ]
          })
        });

        const data = await response.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) {
          await db.addChatLog({ message, lang: safeLang, reply: text, source: 'grok' });
          return res.json({ ok: true, reply: text, source: 'grok' });
        }
        console.error('Réponse Grok inattendue:', JSON.stringify(data).slice(0, 300));
      } catch (err) {
        console.error('Erreur API Grok (xAI):', err.message);
      }
    }

    const reply = GENERIC_REPLY[safeLang];
    await db.addChatLog({ message, lang: safeLang, reply, source: 'fallback' });
    res.json({ ok: true, reply, source: 'fallback' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
