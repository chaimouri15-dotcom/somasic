/* ==========================================================================
   SOMASIC — Assistant marketing multilingue (FR / AR / EN)

   Fonctionnement :
   1) Reconnaissance d'intention par mots-clés (rapide, fonctionne hors-ligne,
      sans dépendance à une API payante).
   2) Si aucune intention ne correspond, le message est envoyé au backend
      (/api/chat). Le backend peut soit renvoyer une réponse générique, soit
      être branché sur l'API Anthropic (voir backend/routes/chat.js) pour
      des réponses plus riches.
   ========================================================================== */

(function(){
  const launcher   = document.getElementById('chat-launcher');
  const win        = document.getElementById('chat-window');
  const closeBtn   = document.getElementById('chatClose');
  const body       = document.getElementById('chatBody');
  const quickWrap  = document.getElementById('chatQuick');
  const form       = document.getElementById('chatForm');
  const input      = document.getElementById('chatInput');
  const typingEl   = document.getElementById('chatTyping');
  const langBtns   = document.querySelectorAll('.chat-lang button');

  let chatLang = localStorage.getItem('somasic_chat_lang') || 'fr';
  const API_BASE = window.SOMASIC_API_BASE || 'http://localhost:4000';

  /* ------------------------------------------------------------------
     Base de connaissances par intention, dans les 3 langues.
     Ajouter une langue : dupliquer un bloc "fr" et l'ajouter aux 3 objets.
     ------------------------------------------------------------------ */
  const KB = {
    greeting: {
      keywords:{
        fr:['bonjour','salut','bonsoir','coucou','hello','slt'],
        ar:['سلام','السلام','مرحبا','أهلا','صباح','مساء'],
        en:['hello','hi','hey','good morning','good evening']
      },
      answer:{
        fr:"Bonjour 👋 Bienvenue chez SOMASIC. Je peux vous renseigner sur nos services d'étalonnage, nos délais, nos tarifs ou vous aider à demander un devis. Que souhaitez-vous savoir ?",
        ar:"مرحبًا 👋 أهلاً بكم في SOMASIC. يمكنني إخباركم عن خدمات المعايرة، الآجال، الأسعار، أو مساعدتكم في طلب عرض سعر. بماذا تودون معرفته؟",
        en:"Hello 👋 Welcome to SOMASIC. I can tell you about our calibration services, timelines, pricing, or help you request a quote. What would you like to know?"
      }
    },
    services: {
      keywords:{
        fr:['service','étalonnage','etalonnage','calibration','domaine','mesure','offre'],
        ar:['خدمة','خدمات','معايرة','قياس','مجال'],
        en:['service','calibration','field','measurement','offer']
      },
      answer:{
        fr:"Nous étalonnons et vérifions les instruments dans 8 domaines : température, pression/vide, masse/pesage, dimensionnel, électricité, volume/débit, humidité/densité, et gestion de parc. Voulez-vous plus de détails sur un domaine en particulier ?",
        ar:"نقوم بمعايرة وفحص الأجهزة في 8 مجالات: الحرارة، الضغط والفراغ، الكتلة والوزن، الأبعاد، الكهرباء، الحجم والتدفق، الرطوبة والكثافة، وتدبير أسطول الأجهزة. هل تريدون تفاصيل حول مجال معين؟",
        en:"We calibrate and verify instruments in 8 fields: temperature, pressure/vacuum, mass/weighing, dimensional, electrical, volume/flow, humidity/density, and fleet management. Would you like more detail on a specific field?"
      }
    },
    devis: {
      keywords:{
        fr:['devis','prix','tarif','combien','coût','cout','budget'],
        ar:['عرض سعر','سعر','ثمن','تكلفة','كم'],
        en:['quote','price','pricing','cost','how much','budget']
      },
      answer:{
        fr:"Le tarif dépend du type d'instrument, du domaine de mesure et du lieu d'intervention (laboratoire ou sur site). Le plus simple est de remplir notre formulaire de devis rapide — voulez-vous que je vous y amène ?",
        ar:"يعتمد السعر على نوع الجهاز، مجال القياس، ومكان التدخل (بالمختبر أو في الموقع). الأسهل هو تعبئة استمارة طلب عرض السعر السريعة — هل تريدون أن أوجهكم إليها؟",
        en:"Pricing depends on the instrument type, measurement field, and location (in our lab or on-site). The easiest way is to fill out our quick quote form — would you like me to take you there?"
      },
      action:{ label:{fr:'Ouvrir le formulaire de devis',ar:'فتح استمارة عرض السعر',en:'Open the quote form'}, href:'#devis' }
    },
    accreditation: {
      keywords:{
        fr:['iso','17025','cofrac','accréditation','accreditation','certifi','norme'],
        ar:['اعتماد','شهادة','معيار','كوفراك'],
        en:['iso','17025','cofrac','accredit','certif','standard']
      },
      answer:{
        fr:"SOMASIC est accrédité ISO/CEI 17025 par le COFRAC (n° 2-1635). Nos certificats sont reconnus via l'accord ILAC-MRA dans plus de 100 pays, ce qui garantit leur validité auprès de vos auditeurs et clients internationaux.",
        ar:"SOMASIC معتمدة وفق ISO/IEC 17025 من طرف COFRAC (رقم 2-1635). شهاداتنا معترف بها عبر اتفاقية ILAC-MRA في أكثر من 100 دولة، مما يضمن صلاحيتها لدى مدققيكم وعملائكم الدوليين.",
        en:"SOMASIC is accredited to ISO/IEC 17025 by COFRAC (No. 2-1635). Our certificates are recognized under the ILAC-MRA agreement in over 100 countries, ensuring their validity with your auditors and international customers."
      }
    },
    delai: {
      keywords:{
        fr:['délai','delai','combien de temps','durée','duree','rapide'],
        ar:['مدة','وقت','آجال','كم من الوقت'],
        en:['delay','how long','turnaround','duration','fast']
      },
      answer:{
        fr:"Les délais varient selon le domaine et le volume d'instruments, en général de quelques jours à deux semaines. Nous confirmons toujours un délai précis dans le devis.",
        ar:"تختلف الآجال حسب المجال وعدد الأجهزة، وعادة ما تتراوح بين بضعة أيام وأسبوعين. نؤكد دائمًا مدة دقيقة ضمن عرض السعر.",
        en:"Turnaround varies by field and volume of instruments, typically from a few days to two weeks. We always confirm a precise timeline in the quote."
      }
    },
    contact: {
      keywords:{
        fr:['contact','téléphone','telephone','adresse','email','joindre','appeler'],
        ar:['اتصال','هاتف','عنوان','بريد','تواصل'],
        en:['contact','phone','address','email','reach','call']
      },
      answer:{
        fr:"Vous pouvez nous joindre au +212 5 22 35 80 09, par email à qualite@somasic.com, ou venir directement à notre laboratoire à Sidi Bernoussi, Casablanca. Voulez-vous que j'ouvre le formulaire de contact ?",
        ar:"يمكنكم الاتصال بنا على +212 5 22 35 80 09، عبر البريد الإلكتروني qualite@somasic.com، أو زيارة مختبرنا مباشرة بسيدي البرنوصي، الدار البيضاء. هل تريدون أن أفتح استمارة الاتصال؟",
        en:"You can reach us at +212 5 22 35 80 09, by email at qualite@somasic.com, or visit our laboratory directly in Sidi Bernoussi, Casablanca. Would you like me to open the contact form?"
      },
      action:{ label:{fr:'Ouvrir le formulaire de contact',ar:'فتح استمارة الاتصال',en:'Open the contact form'}, href:'#contact' }
    },
    secteurs: {
      keywords:{
        fr:['secteur','industrie','client','aéronautique','automobile','pharma'],
        ar:['قطاع','صناعة','عميل','طيران','سيارات'],
        en:['sector','industry','client','aerospace','automotive','pharma']
      },
      answer:{
        fr:"Nous accompagnons l'industrie manufacturière, l'aéronautique, l'automobile, la pharmaceutique, l'agroalimentaire, le BTP, le pétrole/chimie et l'énergie.",
        ar:"نرافق الصناعة التحويلية، الطيران، السيارات، الصيدلة، الصناعات الغذائية، البناء، البترول/الكيمياء والطاقة.",
        en:"We support manufacturing, aerospace, automotive, pharmaceutical, food, construction, oil/chemicals, and energy industries."
      }
    },
    merci: {
      keywords:{
        fr:['merci','au revoir','bye','parfait','super'],
        ar:['شكرا','شكرًا','مع السلامة','وداعا'],
        en:['thanks','thank you','bye','great','perfect']
      },
      answer:{
        fr:"Avec plaisir ! N'hésitez pas si vous avez d'autres questions. Bonne journée 👋",
        ar:"بكل سرور! لا تترددوا في طرح أي سؤال آخر. نتمنى لكم يومًا سعيدًا 👋",
        en:"You're welcome! Feel free to ask anything else. Have a great day 👋"
      }
    }
  };

  const FALLBACK = {
    fr:"Je ne suis pas certain de bien comprendre. Je peux vous parler de nos services, de l'accréditation ISO 17025, des délais, des tarifs ou vous mettre en relation avec notre équipe.",
    ar:"لست متأكدًا من فهمي جيدًا. يمكنني إخباركم عن خدماتنا، اعتماد ISO 17025، الآجال، الأسعار، أو ربطكم بفريقنا.",
    en:"I'm not sure I understand. I can tell you about our services, ISO 17025 accreditation, timelines, pricing, or connect you with our team."
  };

  const QUICK_REPLIES = {
    fr:[['Nos services','services'],['Demander un devis','devis'],['Accréditation ISO','accreditation'],['Nous contacter','contact']],
    ar:[['خدماتنا','services'],['طلب عرض سعر','devis'],['اعتماد ISO','accreditation'],['اتصل بنا','contact']],
    en:[['Our services','services'],['Get a quote','devis'],['ISO accreditation','accreditation'],['Contact us','contact']]
  };

  function detectIntent(text){
    const low = text.toLowerCase();
    for(const [intent, data] of Object.entries(KB)){
      const words = data.keywords[chatLang] || data.keywords.fr;
      if(words.some(w => low.includes(w.toLowerCase()))) return intent;
    }
    return null;
  }

  function addMessage(text, from){
    const div = document.createElement('div');
    div.className = `msg ${from}`;
    div.innerHTML = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function addAction(intentKey){
    const data = KB[intentKey];
    if(!data || !data.action) return;
    const a = document.createElement('a');
    a.href = data.action.href;
    a.className = 'btn btn-primary';
    a.style.cssText = 'display:inline-block;margin:2px 16px 10px;font-size:.8rem;padding:8px 14px;';
    a.textContent = data.action.label[chatLang] || data.action.label.fr;
    a.addEventListener('click', ()=> win.classList.remove('open'));
    body.appendChild(a);
    body.scrollTop = body.scrollHeight;
  }

  function renderQuickReplies(){
    quickWrap.innerHTML = '';
    QUICK_REPLIES[chatLang].forEach(([label, intent])=>{
      const btn = document.createElement('button');
      btn.textContent = label;
      btn.addEventListener('click', ()=> handleUserMessage(label, intent));
      quickWrap.appendChild(btn);
    });
  }

  async function askBackend(text){
    try{
      const res = await fetch(`${API_BASE}/api/chat`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ message:text, lang:chatLang })
      });
      if(!res.ok) throw new Error('network');
      const data = await res.json();
      return data.reply || FALLBACK[chatLang];
    }catch(err){
      return FALLBACK[chatLang];
    }
  }

  async function handleUserMessage(displayText, forcedIntent){
    addMessage(displayText, 'user');
    typingEl.style.display = 'block';
    typingEl.textContent = { fr:'Assistant en train d\u2019écrire…', ar:'المساعد يكتب…', en:'Assistant is typing…' }[chatLang];

    const intent = forcedIntent || detectIntent(displayText);

    setTimeout(async ()=>{
      typingEl.style.display = 'none';
      if(intent && KB[intent]){
        addMessage(KB[intent].answer[chatLang] || KB[intent].answer.fr, 'bot');
        addAction(intent);
      }else{
        const reply = await askBackend(displayText);
        addMessage(reply, 'bot');
      }
    }, 450);
  }

  function resetConversation(){
    body.innerHTML = '';
    addMessage(KB.greeting.answer[chatLang], 'bot');
    renderQuickReplies();
  }

  // --- Ouverture / fermeture ---
  launcher.addEventListener('click', ()=>{
    win.classList.add('open');
    if(!body.hasChildNodes()) resetConversation();
    input.focus();
  });
  closeBtn.addEventListener('click', ()=> win.classList.remove('open'));

  // --- Changement de langue du chatbot ---
  langBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      chatLang = btn.dataset.clang;
      localStorage.setItem('somasic_chat_lang', chatLang);
      langBtns.forEach(b=> b.classList.toggle('active', b === btn));
      resetConversation();
    });
  });

  // --- Envoi via le champ texte ---
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const text = input.value.trim();
    if(!text) return;
    input.value = '';
    handleUserMessage(text);
  });

  // Pré-sélectionne la langue du chatbot selon la langue du site
  document.addEventListener('somasic:langchange', (e)=>{
    chatLang = e.detail.lang;
    langBtns.forEach(b=> b.classList.toggle('active', b.dataset.clang === chatLang));
  });
})();
