/* ==========================================================================
   SOMASIC — Internationalisation (FR / AR / EN)
   Chaque clé de traduction correspond à un attribut data-i18n dans index.html.
   Pour ajouter une langue : dupliquer un bloc, changer le code, et ajouter
   un bouton dans .lang-switch (index.html) + LANGS ci-dessous.
   ========================================================================== */

const LANGS = ['fr', 'ar', 'en'];

const I18N = {
  fr: {
    "brand.tagline":"Métrologie & Étalonnage — ISO 17025",
    "nav.services":"Services","nav.secteurs":"Secteurs","nav.accreditation":"Accréditation",
    "nav.actus":"Actualités","nav.contact":"Contact","nav.devis":"Demander un devis",
    "hero.eyebrow":"Laboratoire accrédité ISO/CEI 17025 · COFRAC N° 2-1635",
    "hero.title":"La précision qui <span class=\"accent\">certifie</span> votre production",
    "hero.lead":"Depuis 1998, SOMASIC étalonne, vérifie et trace vos instruments de mesure — température, pression, masse, dimensionnel, électricité — pour les industries marocaines et internationales.",
    "hero.cta1":"Obtenir un devis rapide","hero.cta2":"Découvrir nos services",
    "hero.stat1":"Année de création","hero.stat2":"Métrologues & techniciens",
    "hero.stat3":"Domaines de mesure accrédités","hero.stat4":"Pays reconnaissant nos certificats (ILAC-MRA)",
    "hero.tol":"Dans la plage de tolérance",
    "strip.item1t":"ISO/CEI 17025","strip.item1":"Accréditation COFRAC n° 2-1635",
    "strip.item2t":"Traçabilité","strip.item2":"Raccordement aux étalons internationaux",
    "strip.item3t":"ILAC-MRA","strip.item3":"Certificats reconnus dans plus de 100 pays",
    "strip.item4t":"Depuis 1998","strip.item4":"Casablanca, Maroc",
    "services.eyebrow":"Ce que nous faisons","services.title":"Étalonnage et vérification, dans 8 domaines de mesure",
    "services.lead":"Nos laboratoires sont équipés d'étalons de référence raccordés aux organismes internationaux, avec une alimentation sécurisée pour garantir la stabilité des mesures les plus sensibles.",
    "svc.temp.tag":"Domaine 01","svc.temp.title":"Température","svc.temp.desc":"Thermomètres, chaînes de température, indicateurs, enregistreurs, sondes et thermocouples.",
    "svc.press.tag":"Domaine 02","svc.press.title":"Pression & vide","svc.press.desc":"Manomètres, chaînes de pression relative gaz et liquide, capteurs et transmetteurs.","svc.press.range":"Gaz & liquide",
    "svc.mass.tag":"Domaine 03","svc.mass.title":"Masse & pesage","svc.mass.desc":"Balances, bascules électroniques et mécaniques, masses étalons.","svc.mass.range":"Précision & justesse",
    "svc.dim.tag":"Domaine 04","svc.dim.title":"Dimensionnel","svc.dim.desc":"Pieds à coulisse, micromètres, comparateurs, jauges et gabarits.",
    "svc.elec.tag":"Domaine 05","svc.elec.title":"Électricité","svc.elec.desc":"Multimètres, pinces ampèremétriques, sources et instruments électriques.","svc.elec.range":"Courant, tension, résistance",
    "svc.vol.tag":"Domaine 06","svc.vol.title":"Volume & débit","svc.vol.desc":"Débitmètres, doseurs, indicateurs de niveau et instruments volumétriques.","svc.vol.range":"Process industriel",
    "svc.hum.tag":"Domaine 07","svc.hum.title":"Humidité & densité","svc.hum.desc":"Hygromètres, densimètres et instruments de contrôle de viscosité.",
    "svc.park.tag":"Service","svc.park.title":"Gestion de parc","svc.park.desc":"Optimisation, suivi et planification de votre parc d'instruments de mesure.","svc.park.range":"Suivi informatisé",
    "process.eyebrow":"Comment ça marche","process.title":"De la réception à votre certificat, en 4 étapes",
    "process.s1.title":"Réception & devis","process.s1.desc":"Vous nous confiez vos instruments ou nous intervenons sur site.",
    "process.s2.title":"Étalonnage","process.s2.desc":"Comparaison avec nos étalons de référence, dans des conditions maîtrisées.",
    "process.s3.title":"Analyse & certificat","process.s3.desc":"Résultats exploités, incertitudes calculées, certificat COFRAC émis.",
    "process.s4.title":"Livraison & suivi","process.s4.desc":"Restitution de vos instruments et rappel automatique de la prochaine échéance.",
    "sectors.eyebrow":"Qui nous faisons confiance","sectors.title":"Des secteurs qui exigent la précision",
    "sectors.1":"🏭 Industrie manufacturière","sectors.2":"✈️ Aéronautique","sectors.3":"🚗 Automobile",
    "sectors.4":"💊 Pharmaceutique","sectors.5":"🌾 Agroalimentaire","sectors.6":"🏗️ BTP",
    "sectors.7":"🛢️ Pétrole & chimie","sectors.8":"⚡ Énergie",
    "why.eyebrow":"Pourquoi SOMASIC","why.title":"L'accréditation ISO/CEI 17025 n'est pas un label, c'est une preuve",
    "why.lead":"Elle démontre la capacité de notre laboratoire à produire des résultats d'étalonnage justes, fiables et traçables — reconnus par vos clients, vos auditeurs et vos donneurs d'ordre internationaux.",
    "why.c1.title":"Métrologues qualifiés","why.c1.desc":"Seuls habilités à réaliser les opérations d'étalonnage, de caractérisation ou de vérification, avec formation continue.",
    "why.c2.title":"Suivi informatisé","why.c2.desc":"Information permanente et transparente, du premier contrat commercial jusqu'à la livraison des certificats.",
    "why.c3.title":"Étalons raccordés","why.c3.desc":"Traçabilité complète aux étalons internationaux, avec alimentation sécurisée et permanente.",
    "news.eyebrow":"Actualités","news.title":"Ressources & actualités métrologie",
    "news.p1.title":"Comprendre l'incertitude de mesure","news.p1.desc":"Pourquoi chaque certificat d'étalonnage doit indiquer une incertitude, et comment la lire.",
    "news.p2.title":"Périodicité d'étalonnage : comment la définir","news.p2.desc":"Nos recommandations pour bâtir un plan de vérification adapté à votre parc d'instruments.",
    "news.p3.title":"ISO/CEI 17025 : ce qui change pour vos audits","news.p3.desc":"Ce que les auditeurs qualité vérifient concrètement sur vos certificats d'étalonnage.",
    "quote.eyebrow":"Devis en 2 minutes","quote.title":"Demandez votre devis d'étalonnage",
    "quote.lead":"Indiquez vos instruments et vos besoins : notre équipe commerciale vous répond sous 24h ouvrées avec une proposition adaptée.",
    "quote.b1t":"Sans engagement","quote.b1":"Devis gratuit et personnalisé",
    "quote.b2t":"Réponse rapide","quote.b2":"Sous 24h ouvrées",
    "quote.b3t":"Sur site ou en laboratoire","quote.b3":"Selon vos contraintes de production",
    "quote.other":"Autre / parc complet",
    "form.name":"Nom complet","form.company":"Société","form.email":"Email","form.phone":"Téléphone",
    "form.domain":"Domaine de mesure","form.msg":"Votre besoin","form.submit":"Envoyer ma demande",
    "form.privacy":"Vos données servent uniquement à traiter votre demande de devis.",
    "form.subject":"Sujet","form.send":"Envoyer le message",
    "contact.eyebrow":"Nous contacter","contact.title":"Parlons de votre parc d'instruments",
    "contact.addr":"Adresse","contact.addr2":"Casablanca, Maroc","contact.phone":"Téléphone","contact.email":"Email",
    "contact.hours":"Horaires","contact.hoursval":"Lun – Ven, 8h30 – 17h30",
    "footer.about":"Laboratoire marocain d'étalonnage et de métrologie, accrédité ISO/CEI 17025 depuis 1998.",
    "footer.h1":"Navigation","footer.h2":"Domaines","footer.h3":"Contact",
    "footer.rights":"© 2026 SOMASIC — Société Marocaine de Services Industriels et de Calibration.",
    "footer.made":"Démo marketing — site & assistant multilingue",
    "chat.online":"En ligne · répond en FR / AR / EN"
  },

  en: {
    "brand.tagline":"Metrology & Calibration — ISO 17025",
    "nav.services":"Services","nav.secteurs":"Industries","nav.accreditation":"Accreditation",
    "nav.actus":"News","nav.contact":"Contact","nav.devis":"Get a quote",
    "hero.eyebrow":"ISO/IEC 17025 accredited laboratory · COFRAC No. 2-1635",
    "hero.title":"The precision that <span class=\"accent\">certifies</span> your production",
    "hero.lead":"Since 1998, SOMASIC calibrates, verifies and traces your measuring instruments — temperature, pressure, mass, dimensional, electrical — for Moroccan and international industries.",
    "hero.cta1":"Get a fast quote","hero.cta2":"Discover our services",
    "hero.stat1":"Founded in","hero.stat2":"Metrologists & technicians",
    "hero.stat3":"Accredited measurement fields","hero.stat4":"Countries recognizing our certificates (ILAC-MRA)",
    "hero.tol":"Within tolerance range",
    "strip.item1t":"ISO/IEC 17025","strip.item1":"COFRAC accreditation No. 2-1635",
    "strip.item2t":"Traceability","strip.item2":"Linked to international reference standards",
    "strip.item3t":"ILAC-MRA","strip.item3":"Certificates recognized in over 100 countries",
    "strip.item4t":"Since 1998","strip.item4":"Casablanca, Morocco",
    "services.eyebrow":"What we do","services.title":"Calibration and verification, across 8 measurement fields",
    "services.lead":"Our laboratories use reference standards linked to international bodies, with secured power supply to guarantee the stability of the most sensitive measurements.",
    "svc.temp.tag":"Field 01","svc.temp.title":"Temperature","svc.temp.desc":"Thermometers, temperature chains, indicators, recorders, probes and thermocouples.",
    "svc.press.tag":"Field 02","svc.press.title":"Pressure & vacuum","svc.press.desc":"Manometers, gas and liquid relative pressure chains, sensors and transmitters.","svc.press.range":"Gas & liquid",
    "svc.mass.tag":"Field 03","svc.mass.title":"Mass & weighing","svc.mass.desc":"Electronic and mechanical scales and balances, reference weights.","svc.mass.range":"Accuracy & precision",
    "svc.dim.tag":"Field 04","svc.dim.title":"Dimensional","svc.dim.desc":"Calipers, micrometers, comparators, gauges and templates.",
    "svc.elec.tag":"Field 05","svc.elec.title":"Electrical","svc.elec.desc":"Multimeters, clamp meters, sources and electrical instruments.","svc.elec.range":"Current, voltage, resistance",
    "svc.vol.tag":"Field 06","svc.vol.title":"Volume & flow","svc.vol.desc":"Flow meters, dosing devices, level indicators and volumetric instruments.","svc.vol.range":"Industrial process",
    "svc.hum.tag":"Field 07","svc.hum.title":"Humidity & density","svc.hum.desc":"Hygrometers, densimeters and viscosity control instruments.",
    "svc.park.tag":"Service","svc.park.title":"Fleet management","svc.park.desc":"Optimization, tracking and planning of your measuring instrument fleet.","svc.park.range":"Computerized tracking",
    "process.eyebrow":"How it works","process.title":"From intake to your certificate, in 4 steps",
    "process.s1.title":"Intake & quote","process.s1.desc":"You send us your instruments, or we intervene on-site.",
    "process.s2.title":"Calibration","process.s2.desc":"Comparison against our reference standards, under controlled conditions.",
    "process.s3.title":"Analysis & certificate","process.s3.desc":"Results processed, uncertainties calculated, COFRAC certificate issued.",
    "process.s4.title":"Delivery & follow-up","process.s4.desc":"Instruments returned, with automatic reminders for the next due date.",
    "sectors.eyebrow":"Who trusts us","sectors.title":"Industries that demand precision",
    "sectors.1":"🏭 Manufacturing","sectors.2":"✈️ Aerospace","sectors.3":"🚗 Automotive",
    "sectors.4":"💊 Pharmaceutical","sectors.5":"🌾 Food industry","sectors.6":"🏗️ Construction",
    "sectors.7":"🛢️ Oil & chemicals","sectors.8":"⚡ Energy",
    "why.eyebrow":"Why SOMASIC","why.title":"ISO/IEC 17025 accreditation isn't a label — it's proof",
    "why.lead":"It demonstrates our laboratory's ability to produce accurate, reliable and traceable calibration results — recognized by your customers, your auditors, and your international clients.",
    "why.c1.title":"Qualified metrologists","why.c1.desc":"The only staff authorized to perform calibration, characterization or verification, with ongoing training.",
    "why.c2.title":"Computerized tracking","why.c2.desc":"Continuous, transparent information from the first commercial contract to certificate delivery.",
    "why.c3.title":"Linked reference standards","why.c3.desc":"Full traceability to international reference standards, with secure, permanent power supply.",
    "news.eyebrow":"News","news.title":"Metrology resources & news",
    "news.p1.title":"Understanding measurement uncertainty","news.p1.desc":"Why every calibration certificate must state an uncertainty, and how to read it.",
    "news.p2.title":"Calibration frequency: how to define it","news.p2.desc":"Our recommendations for building a verification plan suited to your instrument fleet.",
    "news.p3.title":"ISO/IEC 17025: what changes for your audits","news.p3.desc":"What quality auditors actually check on your calibration certificates.",
    "quote.eyebrow":"Quote in 2 minutes","quote.title":"Request your calibration quote",
    "quote.lead":"Tell us about your instruments and needs: our sales team responds within 24 business hours with a tailored proposal.",
    "quote.b1t":"No commitment","quote.b1":"Free, personalized quote",
    "quote.b2t":"Fast response","quote.b2":"Within 24 business hours",
    "quote.b3t":"On-site or in lab","quote.b3":"Based on your production constraints",
    "quote.other":"Other / full fleet",
    "form.name":"Full name","form.company":"Company","form.email":"Email","form.phone":"Phone",
    "form.domain":"Measurement field","form.msg":"Your need","form.submit":"Send my request",
    "form.privacy":"Your data is only used to process your quote request.",
    "form.subject":"Subject","form.send":"Send message",
    "contact.eyebrow":"Contact us","contact.title":"Let's talk about your instrument fleet",
    "contact.addr":"Address","contact.addr2":"Casablanca, Morocco","contact.phone":"Phone","contact.email":"Email",
    "contact.hours":"Hours","contact.hoursval":"Mon – Fri, 8:30am – 5:30pm",
    "footer.about":"Moroccan calibration and metrology laboratory, ISO/IEC 17025 accredited since 1998.",
    "footer.h1":"Navigation","footer.h2":"Fields","footer.h3":"Contact",
    "footer.rights":"© 2026 SOMASIC — Moroccan Company for Industrial Services and Calibration.",
    "footer.made":"Marketing demo — website & multilingual assistant",
    "chat.online":"Online · replies in FR / AR / EN"
  },

  ar: {
    "brand.tagline":"القياس والمعايرة — ISO 17025",
    "nav.services":"الخدمات","nav.secteurs":"القطاعات","nav.accreditation":"الاعتماد",
    "nav.actus":"الأخبار","nav.contact":"اتصل بنا","nav.devis":"اطلب عرض سعر",
    "hero.eyebrow":"مختبر معتمد ISO/IEC 17025 · COFRAC رقم 2-1635",
    "hero.title":"الدقة التي <span class=\"accent\">تعتمد</span> إنتاجكم",
    "hero.lead":"منذ 1998، تقوم SOMASIC بمعايرة وفحص وتتبع أجهزة القياس لديكم — الحرارة، الضغط، الكتلة، الأبعاد، الكهرباء — لفائدة الصناعات المغربية والدولية.",
    "hero.cta1":"احصل على عرض سعر سريع","hero.cta2":"اكتشف خدماتنا",
    "hero.stat1":"سنة التأسيس","hero.stat2":"خبراء قياس وتقنيون",
    "hero.stat3":"مجالات قياس معتمدة","hero.stat4":"دولة تعترف بشهاداتنا (ILAC-MRA)",
    "hero.tol":"ضمن مجال التفاوت المسموح",
    "strip.item1t":"ISO/IEC 17025","strip.item1":"اعتماد COFRAC رقم 2-1635",
    "strip.item2t":"إمكانية التتبع","strip.item2":"مرتبطة بالمعايير الدولية",
    "strip.item3t":"ILAC-MRA","strip.item3":"شهادات معترف بها في أكثر من 100 دولة",
    "strip.item4t":"منذ 1998","strip.item4":"الدار البيضاء، المغرب",
    "services.eyebrow":"ماذا نقدم","services.title":"المعايرة والفحص في 8 مجالات قياس",
    "services.lead":"تتوفر مختبراتنا على معايير مرجعية مرتبطة بهيئات دولية، مع تغذية كهربائية آمنة لضمان استقرار القياسات الحساسة.",
    "svc.temp.tag":"المجال 01","svc.temp.title":"الحرارة","svc.temp.desc":"موازين الحرارة، سلاسل القياس الحراري، المؤشرات، المسجلات، المجسات.",
    "svc.press.tag":"المجال 02","svc.press.title":"الضغط والفراغ","svc.press.desc":"مقاييس الضغط، سلاسل الضغط النسبي للغاز والسوائل، المستشعرات.","svc.press.range":"غاز وسائل",
    "svc.mass.tag":"المجال 03","svc.mass.title":"الكتلة والوزن","svc.mass.desc":"موازين إلكترونية وميكانيكية، كتل معيارية.","svc.mass.range":"دقة وضبط",
    "svc.dim.tag":"المجال 04","svc.dim.title":"الأبعاد","svc.dim.desc":"الفرجار، الميكرومتر، أجهزة المقارنة والقوالب.",
    "svc.elec.tag":"المجال 05","svc.elec.title":"الكهرباء","svc.elec.desc":"أجهزة القياس المتعدد، ملاقط التيار، مصادر وأدوات كهربائية.","svc.elec.range":"تيار، جهد، مقاومة",
    "svc.vol.tag":"المجال 06","svc.vol.title":"الحجم والتدفق","svc.vol.desc":"مقاييس التدفق، أجهزة الجرعات، مؤشرات المستوى.","svc.vol.range":"عمليات صناعية",
    "svc.hum.tag":"المجال 07","svc.hum.title":"الرطوبة والكثافة","svc.hum.desc":"أجهزة قياس الرطوبة والكثافة واللزوجة.",
    "svc.park.tag":"خدمة","svc.park.title":"تدبير أسطول الأجهزة","svc.park.desc":"تحسين ومتابعة وتخطيط أسطول أجهزة القياس لديكم.","svc.park.range":"متابعة معلوماتية",
    "process.eyebrow":"كيف نعمل","process.title":"من الاستلام إلى شهادتكم، في 4 خطوات",
    "process.s1.title":"الاستلام وعرض السعر","process.s1.desc":"تسلموننا أجهزتكم أو نتدخل في موقعكم.",
    "process.s2.title":"المعايرة","process.s2.desc":"مقارنة بالمعايير المرجعية في ظروف مضبوطة.",
    "process.s3.title":"التحليل والشهادة","process.s3.desc":"معالجة النتائج، حساب الشكوك، إصدار شهادة COFRAC.",
    "process.s4.title":"التسليم والمتابعة","process.s4.desc":"إرجاع الأجهزة وتذكير تلقائي بالموعد القادم.",
    "sectors.eyebrow":"من يثق بنا","sectors.title":"قطاعات تتطلب الدقة",
    "sectors.1":"🏭 الصناعة التحويلية","sectors.2":"✈️ الطيران","sectors.3":"🚗 السيارات",
    "sectors.4":"💊 الصيدلة","sectors.5":"🌾 الصناعات الغذائية","sectors.6":"🏗️ البناء والأشغال",
    "sectors.7":"🛢️ البترول والكيمياء","sectors.8":"⚡ الطاقة",
    "why.eyebrow":"لماذا SOMASIC","why.title":"اعتماد ISO/IEC 17025 ليس مجرد شعار، بل دليل",
    "why.lead":"إنه يثبت قدرة مختبرنا على تقديم نتائج معايرة دقيقة وموثوقة وقابلة للتتبع — معترف بها من طرف عملائكم ومدققيكم وشركائكم الدوليين.",
    "why.c1.title":"خبراء قياس مؤهلون","why.c1.desc":"الوحيدون المخولون لإجراء عمليات المعايرة والتوصيف والفحص، مع تكوين مستمر.",
    "why.c2.title":"متابعة معلوماتية","why.c2.desc":"معلومات دائمة وشفافة من أول عقد تجاري إلى تسليم الشهادات.",
    "why.c3.title":"معايير مرتبطة دوليا","why.c3.desc":"إمكانية تتبع كاملة إلى المعايير الدولية، مع تغذية كهربائية آمنة ودائمة.",
    "news.eyebrow":"الأخبار","news.title":"موارد وأخبار القياس",
    "news.p1.title":"فهم عدم اليقين في القياس","news.p1.desc":"لماذا يجب أن تتضمن كل شهادة معايرة قيمة عدم اليقين، وكيفية قراءتها.",
    "news.p2.title":"دورية المعايرة: كيف تحددها","news.p2.desc":"توصياتنا لبناء خطة فحص مناسبة لأسطول أجهزتكم.",
    "news.p3.title":"ISO/IEC 17025: ما الذي يتغير في تدقيقكم","news.p3.desc":"ما الذي يتحقق منه المدققون فعليًا في شهادات المعايرة الخاصة بكم.",
    "quote.eyebrow":"عرض سعر في دقيقتين","quote.title":"اطلب عرض سعر المعايرة",
    "quote.lead":"أخبرونا عن أجهزتكم واحتياجاتكم: يرد عليكم فريقنا التجاري خلال 24 ساعة عمل بعرض مناسب.",
    "quote.b1t":"بدون التزام","quote.b1":"عرض سعر مجاني وشخصي",
    "quote.b2t":"رد سريع","quote.b2":"خلال 24 ساعة عمل",
    "quote.b3t":"في الموقع أو المختبر","quote.b3":"حسب ظروف إنتاجكم",
    "quote.other":"أخرى / أسطول كامل",
    "form.name":"الاسم الكامل","form.company":"الشركة","form.email":"البريد الإلكتروني","form.phone":"الهاتف",
    "form.domain":"مجال القياس","form.msg":"احتياجكم","form.submit":"إرسال طلبي",
    "form.privacy":"تُستخدم بياناتكم فقط لمعالجة طلب عرض السعر.",
    "form.subject":"الموضوع","form.send":"إرسال الرسالة",
    "contact.eyebrow":"اتصلوا بنا","contact.title":"لنتحدث عن أسطول أجهزتكم",
    "contact.addr":"العنوان","contact.addr2":"الدار البيضاء، المغرب","contact.phone":"الهاتف","contact.email":"البريد الإلكتروني",
    "contact.hours":"ساعات العمل","contact.hoursval":"الإثنين – الجمعة، 8:30 – 17:30",
    "footer.about":"مختبر مغربي للمعايرة والقياس، معتمد ISO/IEC 17025 منذ 1998.",
    "footer.h1":"التصفح","footer.h2":"المجالات","footer.h3":"اتصل بنا",
    "footer.rights":"© 2026 SOMASIC — الشركة المغربية للخدمات الصناعية والمعايرة.",
    "footer.made":"عرض تسويقي — موقع ومساعد متعدد اللغات",
    "chat.online":"متصل الآن · يرد بالفرنسية والعربية والإنجليزية"
  }
};

function applyLanguage(lang){
  if(!LANGS.includes(lang)) lang = 'fr';
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(dict[key] !== undefined){
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('.lang-switch button').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  localStorage.setItem('somasic_lang', lang);
  document.dispatchEvent(new CustomEvent('somasic:langchange',{ detail:{ lang } }));
}

document.addEventListener('DOMContentLoaded', ()=>{
  const saved = localStorage.getItem('somasic_lang') || 'fr';
  applyLanguage(saved);

  document.querySelectorAll('.lang-switch button').forEach(btn=>{
    btn.addEventListener('click', ()=> applyLanguage(btn.dataset.lang));
  });
});


/* Clés v2 — témoignages (merge) */
(function(){
  var extra = {
    fr: {
      "nav.testimonials": "Témoignages",
      "testimonials.eyebrow": "Ils nous font confiance",
      "testimonials.title": "Ce que disent nos clients industriels",
      "testimonials.t1": "\"SOMASIC assure l'étalonnage de notre parc de balances et de chaînes de température depuis plusieurs années. Les certificats sont clairs, les délais tenus, et le suivi impeccable.\"",
      "testimonials.a1": "— Responsable Qualité, industrie pharmaceutique (Casablanca)",
      "testimonials.t2": "\"Accréditation COFRAC reconnue par nos auditeurs internationaux. Un partenaire fiable pour nos instruments de pression et de force.\"",
      "testimonials.a2": "— Métrologue, équipementier automobile",
      "testimonials.t3": "\"Interventions sur site et en laboratoire. L'équipe comprend les contraintes de production et s'adapte. Nous recommandons SOMASIC.\"",
      "testimonials.a3": "— Directeur technique, agroalimentaire"
    },
    en: {
      "nav.testimonials": "Testimonials",
      "testimonials.eyebrow": "Trusted by industry",
      "testimonials.title": "What our industrial clients say",
      "testimonials.t1": "\"SOMASIC has calibrated our scales and temperature chains for several years. Clear certificates, on-time delivery, excellent follow-up.\"",
      "testimonials.a1": "— Quality Manager, pharmaceutical industry (Casablanca)",
      "testimonials.t2": "\"COFRAC accreditation recognized by our international auditors. A reliable partner for pressure and force instruments.\"",
      "testimonials.a2": "— Metrologist, automotive supplier",
      "testimonials.t3": "\"On-site and lab interventions. The team understands production constraints. We recommend SOMASIC.\"",
      "testimonials.a3": "— Technical Director, food industry"
    },
    ar: {
      "nav.testimonials": "شهادات",
      "testimonials.eyebrow": "يثقون بنا",
      "testimonials.title": "ماذا يقول عملاؤنا الصناعيون",
      "testimonials.t1": "\"تقوم SOMASIC بمعايرة موازيننا وسلاسل الحرارة منذ سنوات. شهادات واضحة ومواعيد محترمة ومتابعة ممتازة.\"",
      "testimonials.a1": "— مسؤول الجودة، صناعة صيدلانية (الدار البيضاء)",
      "testimonials.t2": "\"اعتماد COFRAC معترف به من مدققينا الدوليين. شريك موثوق لأجهزة الضغط والقوة.\"",
      "testimonials.a2": "— مترولوجي، مورد سيارات",
      "testimonials.t3": "\"تدخلات في الموقع وفي المختبر. الفريق يفهم قيود الإنتاج. نوصي بـ SOMASIC.\"",
      "testimonials.a3": "— المدير التقني، الصناعات الغذائية"
    }
  };
  if (typeof I18N !== 'undefined') {
    ['fr','en','ar'].forEach(function(l){
      if (I18N[l] && extra[l]) Object.assign(I18N[l], extra[l]);
    });
  }
})();
