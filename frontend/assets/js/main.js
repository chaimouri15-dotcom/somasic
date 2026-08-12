/* ==========================================================================
   SOMASIC — Interactions principales du site
   ========================================================================== */

// --- Menu mobile ---
const burgerBtn = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
if(burgerBtn){
  burgerBtn.addEventListener('click', ()=>{
    const open = navLinks.classList.toggle('open');
    burgerBtn.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=> navLinks.classList.remove('open'));
  });
}

// --- Animation de la jauge (élément signature du hero) ---
window.addEventListener('load', ()=>{
  const needle = document.getElementById('gaugeNeedle');
  if(needle){
    setTimeout(()=>{ needle.style.transform = 'rotate(45deg)'; }, 400);
  }
});

// --- Config API (adapter l'URL si le backend est déployé ailleurs) ---
const API_BASE = window.SOMASIC_API_BASE || 'http://localhost:4000';

// --- Formulaire de devis ---
const quoteForm = document.getElementById('quoteForm');
if(quoteForm){
  quoteForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const status = document.getElementById('quoteStatus');
    const payload = Object.fromEntries(new FormData(quoteForm).entries());
    try{
      const res = await fetch(`${API_BASE}/api/devis`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload)
      });
      if(!res.ok) throw new Error('network');
      status.className = 'form-status ok';
      status.textContent = 'Merci ! Votre demande de devis a bien été envoyée. Nous revenons vers vous sous 24h ouvrées.';
      quoteForm.reset();
    }catch(err){
      status.className = 'form-status err';
      status.textContent = "Le serveur n'est pas joignable pour le moment. Écrivez-nous directement à qualite@somasic.com.";
    }
  });
}

// --- Formulaire de contact ---
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const status = document.getElementById('contactStatus');
    const payload = Object.fromEntries(new FormData(contactForm).entries());
    try{
      const res = await fetch(`${API_BASE}/api/contact`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload)
      });
      if(!res.ok) throw new Error('network');
      status.className = 'form-status ok';
      status.textContent = 'Message envoyé. Merci, nous vous répondons rapidement.';
      contactForm.reset();
    }catch(err){
      status.className = 'form-status err';
      status.textContent = "Le serveur n'est pas joignable pour le moment. Écrivez-nous directement à qualite@somasic.com.";
    }
  });
}

// --- PWA : enregistrement du service worker (mode application mobile) ---
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('service-worker.js').catch(()=>{
      /* silencieux : fonctionne aussi sans service worker */
    });
  });
}
