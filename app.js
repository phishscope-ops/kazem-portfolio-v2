/* =========================================================
   Kazem Salah — portfolio (preview build)
   Content is bilingual: {en, ar}. Everything shown is real.
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- dictionary ---------------- */
  const I18N = {
    en: {
      'brand.role': 'Media Buyer · Web Builder',
      'nav.home': 'Home', 'nav.about': 'About', 'nav.services': 'Services',
      'nav.work': 'Work', 'nav.process': 'Process', 'nav.certs': 'Certificates', 'nav.contact': 'Contact',
      'cta.talk': "Let's Talk", 'cta.cv': 'Download CV', 'cta.work': 'View My Work',

      'hero.eyebrow': "Hello, I'm",
      'hero.name': 'Kazem Salah',
      'hero.role': 'Media Buyer & Web Builder',
      'hero.lead': 'I turn ad spend and data into growth — then build the Arabic-first websites and apps that carry it.',
      'hero.sub': 'Live builds for restaurants, cafés and platforms. Every one of them is online right now, not a mock-up.',
      'hero.trust': 'Published for restaurants, cafés and platforms across Egypt',
      'hero.pill': 'Live projects shipped',
      'hero.floatT': 'Arabic-first RTL',
      'hero.floatS': 'Every build ships in Arabic + English',

      'strip.label': 'Built for real businesses',

      'about.label': 'About me',
      'about.h2': 'I build the sites businesses actually run on.',
      'about.s1': 'Live projects', 'about.s2': 'Restaurant & café menus', 'about.s3': 'Certificates & trainings',
      'about.cta': 'More about me',
      'about.quote': '“I started inside the operation — customer service at a shipping company in Port Said, chasing orders from Alibaba and Taobao until they reached the customer. That taught me where a business slows down.”',
      'about.p1': 'Today I work as a Junior Media Buyer and a Data Scientist, and I design and publish the websites that carry the campaigns: digital menus, ordering platforms and Arabic-first web apps.',
      'about.sigRole': 'Port Said, Egypt · Junior Media Buyer',

      'svc.label': 'What I do', 'svc.h2': 'Services I offer',
      'svc.1t': 'Digital menus & ordering',
      'svc.1b': 'QR menus with search, a cart, delivery zones and WhatsApp orders — with an owner dashboard behind them.',
      'svc.1go': '5 menus live',
      'svc.2t': 'Arabic-first web apps',
      'svc.2b': 'RTL interfaces, accounts, admin panels and databases — built mobile-first, then checked on every screen.',
      'svc.2go': 'Masarak · PhishScope · Aadati',
      'svc.3t': 'Paid ads & performance',
      'svc.3b': 'Meta campaigns with segmented audiences, A/B tests, budget allocation and KPI tracking that shows what moved.',
      'svc.3go': 'Junior Media Buyer',
      'svc.4t': 'Data & reporting',
      'svc.4b': 'Google Analytics, Power BI dashboards and the reporting that tells you which channel actually paid back.',
      'svc.4go': 'Data Scientist @ FlueroGen',

      'tech.label': 'Tools & skills', 'tech.h2': 'Technologies I use',

      'work.label': 'Featured projects', 'work.h2': 'Selected work',
      'work.all': 'View all projects', 'work.less': 'Show less',

      'proc.label': 'My process', 'proc.h2': 'How I build',
      'proc.1t': 'Discover', 'proc.1b': 'Questions before code: who opens this, on what phone, and what must never break.',
      'proc.2t': 'Options', 'proc.2b': 'Two or three design directions with real screens, so you pick before anything is built.',
      'proc.3t': 'Build', 'proc.3b': 'Arabic and English from the first line, mobile-first, copy written for the actual customer.',
      'proc.4t': 'Test', 'proc.4b': '360px, 390px and desktop, an image budget, and a security pass on every form.',
      'proc.5t': 'Launch', 'proc.5b': 'Your own link, a copy of the source, and a dashboard you can run without me.',

      'cert.label': 'Certificates & training', 'cert.h2': "What I've trained in",
      'cert.lede': 'Ten certificates and workshops — ITIDA / CREATIVA courses, first aid, leadership, and Google DevFest.',

      'cta.label': "Let's connect",
      'cta.h2': "Have a project in mind? Let's build something that stays up.",
      'cta.p': 'Send a message, or reach me directly — WhatsApp is fastest.',
      'cta.emailL': 'Email', 'cta.phoneL': 'WhatsApp', 'cta.locL': 'Location', 'cta.loc': 'Port Said, Egypt',
      'form.name': 'Your name', 'form.email': 'Your email', 'form.project': 'Project', 'form.msg': 'Your message',
      'form.send': 'Send message', 'form.note': 'This opens your email app with the message ready to send.',
      'foot.built': 'Designed and built by me',
      'meta.workAll': 'View all {n} projects'
    },
    ar: {
      'brand.role': 'ميديا باير · باني مواقع',
      'nav.home': 'الرئيسية', 'nav.about': 'عني', 'nav.services': 'الخدمات',
      'nav.work': 'شغلي', 'nav.process': 'طريقة العمل', 'nav.certs': 'الشهادات', 'nav.contact': 'تواصل',
      'cta.talk': 'كلمني', 'cta.cv': 'حمّل السيرة الذاتية', 'cta.work': 'شوف شغلي',

      'hero.eyebrow': 'أهلًا، أنا',
      'hero.name': 'كاظم صلاح',
      'hero.role': 'ميديا باير وباني مواقع',
      'hero.lead': 'أحوّل ميزانية الإعلان والبيانات إلى نمو — وبعدين أبني المواقع والتطبيقات العربية اللي تشيله.',
      'hero.sub': 'مشاريع منشورة لمطاعم وكافيهات ومنصات. كلهم شغالين على النت دلوقتي، مش تصاميم.',
      'hero.trust': 'شغل منشور لمطاعم وكافيهات ومنصات في مصر',
      'hero.pill': 'مشروع منشور',
      'hero.floatT': 'عربي أولًا RTL',
      'hero.floatS': 'كل مشروع بالعربي والإنجليزي',

      'strip.label': 'شغل لأعمال حقيقية',

      'about.label': 'عني',
      'about.h2': 'ببني المواقع اللي البيزنس بيشتغل عليها فعلًا.',
      'about.s1': 'مشروع منشور', 'about.s2': 'منيو مطعم وكافيه', 'about.s3': 'شهادة وتدريب',
      'about.cta': 'اعرف أكتر',
      'about.quote': '«بدأت من جوه الشغل — خدمة عملاء في شركة شحن في بورسعيد، بجرّي على طلبات من علي بابا وتاوباو لحد ما توصل للعميل. من هنا عرفت البيزنس بيبطأ فين.»',
      'about.p1': 'دلوقتي بشتغل Junior Media Buyer وData Scientist، وبصمّم وأنشر المواقع اللي بتشيل الحملات: منيوهات رقمية، ومنصات طلبات، وتطبيقات ويب عربية أولًا.',
      'about.sigRole': 'بورسعيد، مصر · ميديا باير',

      'svc.label': 'اللي بعمله', 'svc.h2': 'خدماتي',
      'svc.1t': 'منيو رقمي وطلبات',
      'svc.1b': 'منيو بـ QR فيه بحث وسلة ومناطق توصيل وطلبات واتساب — ولوحة تحكم للمالك ورا كل ده.',
      'svc.1go': '٥ منيوهات شغالة',
      'svc.2t': 'تطبيقات ويب عربية',
      'svc.2b': 'واجهات RTL، وحسابات، ولوحات تحكم، وقواعد بيانات — مبنية للموبايل الأول ومتراجعة على كل مقاس.',
      'svc.2go': 'مسارك · فيش سكوب · عاداتي',
      'svc.3t': 'إعلانات وأداء',
      'svc.3b': 'حملات ميتا بجمهور مقسّم واختبارات A/B وتوزيع ميزانية ومتابعة مؤشرات تبيّن إيه اللي جاب نتيجة.',
      'svc.3go': 'Junior Media Buyer',
      'svc.4t': 'بيانات وتقارير',
      'svc.4b': 'Google Analytics ولوحات Power BI والتقارير اللي تقولك القناة رجّعت فلوسها ولا لأ.',
      'svc.4go': 'Data Scientist في FlueroGen',

      'tech.label': 'أدوات ومهارات', 'tech.h2': 'التقنيات اللي بشتغل بيها',

      'work.label': 'مشاريع مختارة', 'work.h2': 'شغل منشور',
      'work.all': 'شوف كل المشاريع', 'work.less': 'أقل',

      'proc.label': 'طريقة عملي', 'proc.h2': 'ببني إزاي',
      'proc.1t': 'أفهم', 'proc.1b': 'أسئلة قبل أي كود: مين هيفتح ده، وعلى أنهي موبايل، وإيه اللي مينفعش يقع.',
      'proc.2t': 'اختيارات', 'proc.2b': 'اتنين أو تلات اتجاهات تصميم بشاشات حقيقية، تختار قبل ما نبدأ نبني.',
      'proc.3t': 'أبني', 'proc.3b': 'عربي وإنجليزي من أول سطر، للموبايل الأول، والكلام مكتوب للعميل الحقيقي.',
      'proc.4t': 'أختبر', 'proc.4b': '٣٦٠ و٣٩٠ وديسكتوب، وميزانية صور، ومراجعة أمان على كل فورم.',
      'proc.5t': 'أنشر', 'proc.5b': 'رابطك الخاص، ونسخة من الكود، ولوحة تحكم تقدر تديرها من غيري.',

      'cert.label': 'شهادات وتدريب', 'cert.h2': 'اللي اتدربت عليه',
      'cert.lede': 'عشر شهادات وورش — دورات إيتيدا وكريتيفا، وإسعافات أولية، وقيادة، وDevFest من جوجل.',

      'cta.label': 'خلينا نتكلم',
      'cta.h2': 'عندك مشروع؟ خلينا نبني حاجة تفضل شغالة.',
      'cta.p': 'ابعت رسالة أو كلمني على طول — واتساب أسرع.',
      'cta.emailL': 'الإيميل', 'cta.phoneL': 'واتساب', 'cta.locL': 'المكان', 'cta.loc': 'بورسعيد، مصر',
      'form.name': 'اسمك', 'form.email': 'إيميلك', 'form.project': 'المشروع', 'form.msg': 'رسالتك',
      'form.send': 'ابعت الرسالة', 'form.note': 'ده هيفتح برنامج الإيميل عندك والرسالة جاهزة للإرسال.',
      'foot.built': 'مصمم ومبني بإيدي',
      'meta.workAll': 'شوف كل المشاريع ({n})'
    }
  };

  /* ---------------- projects (real, in his order of importance) ---------------- */
  const PROJECTS = [
    { id:'masarak', featured:true, cover:'assets/img/work/masarak.webp', name:'Masarak', nameAr:'مسارك',
      url:'https://masarak-ai.onrender.com', cat:{en:'Web app · AI', ar:'تطبيق ويب · ذكاء اصطناعي'}, year:'2026',
      d:{ en:'An Arabic-first platform that maps a student’s courses to skills, matches them to 49 career tracks, shows the skill gap and builds a free learning roadmap.',
          ar:'منصة عربية أولًا تربط مواد الطالب بالمهارات، وتطابقها مع ٤٩ مسارًا وظيفيًا، وتوضح الفجوة المهارية وتبني خطة تعلم مجانية.' } },
    { id:'phishscope', featured:true, cover:'assets/img/work/phishscope.webp', name:'PhishScope', nameAr:'فيش سكوب',
      url:'https://phishscope-api-ltt0.onrender.com/', cat:{en:'Cybersecurity · AI', ar:'أمن سيبراني · ذكاء اصطناعي'}, year:'2026',
      d:{ en:'Graduation project: an Android app and web scanner that check SMS, links, emails and QR codes with ML models and a live risk engine.',
          ar:'مشروع التخرج: تطبيق أندرويد وفاحص ويب يتحققون من الرسائل والروابط والإيميلات ورموز QR بنماذج ذكاء اصطناعي ومحرك مخاطر مباشر.' } },
    { id:'sharik', featured:true, cover:'assets/img/work/sharik.webp', name:'Sharik', nameAr:'شريك',
      url:'https://sharik-hqsy.onrender.com/', cat:{en:'B2B · SaaS', ar:'B2B · SaaS'}, year:'2026',
      d:{ en:'A lead marketplace between companies: post a client you cannot serve, another company in the sector takes it, and both sides settle through the platform.',
          ar:'سوق ليدز بين الشركات: انشر عميلًا لا تستطيع خدمته، وتأخذه شركة أخرى في نفس المجال، وكلاهما يُحاسب عبر المنصة.' } },
    { id:'travel', featured:true, cover:'assets/img/work/travel.webp', name:'Travel Port Said', nameAr:'ترافيل بورسعيد',
      url:'https://travelportsaid.surge.sh', cat:{en:'Tourism · Web + Android', ar:'سياحة · ويب + أندرويد'}, year:'2026',
      d:{ en:'A tourism guide to Port Said: 125 places with hours, cost and map links, three-day plans, ten transport lines, and a trip planner that builds a route from a budget.',
          ar:'دليل سياحي لبورسعيد: ١٢٥ مكانًا بساعات الزيارة والتكلفة وروابط الخريطة، وخطط ثلاثة أيام، وعشرة خطوط مواصلات، ومخطط رحلة يبني مسارًا من ميزانية.' } },
    { id:'luxor', featured:true, cover:'assets/img/work/luxor.webp', name:'Luxor Horizon', nameAr:'لوكسور هورايزون',
      url:'https://phishscope-ops.github.io/luxor-horizon/', cat:{en:'Tourism · Website', ar:'سياحة · موقع'}, year:'2026',
      d:{ en:'A cinematic private-tours site for Luxor: an animated dawn-to-night temple hero, nine filterable tours with hourly itineraries and a WhatsApp trip builder.',
          ar:'موقع سينمائي لرحلات الأقصر الخاصة: غلاف متحرك للمعابد من الفجر إلى الليل، وتسع رحلات قابلة للتصفية ببرامج يومية مفصلة، ومُنشئ رحلات عبر واتساب.' } },
    { id:'vokepos', featured:true, cover:'assets/img/work/vokepos.webp', name:'VokePOS', nameAr:'فوك بوس',
      url:'https://vokeapps.com', cat:{en:'Product · SaaS', ar:'منتج · SaaS'}, year:'2026',
      d:{ en:'His own product: an integrated POS and QR digital-menu system for restaurants, cafés and gaming lounges, sold to Egyptian businesses.',
          ar:'منتجه الخاص: نظام كاشير متكامل ومنيو رقمي بـ QR للمطاعم والكافيهات وصالات البلايستيشن، يُباع للأعمال المصرية.' } },
    { id:'beetle', cover:'assets/img/work/beetle.webp', name:'Beetle', nameAr:'بيتل',
      url:'https://kazem-mohammed.github.io/beetle-digital-menu/', cat:{en:'Café · Coffee', ar:'كافيه · قهوة'}, year:'2026',
      d:{ en:'An editorial-style digital experience for a coffee house — hero photography, a long brand story, searchable menu categories and a product quick-view dialog.',
          ar:'تجربة رقمية بأسلوب تحريري لكافيه — صورة غلاف ضخمة، وقصة طويلة عن العلامة، وتصنيفات منيو قابلة للبحث، ونافذة تفاصيل سريعة لكل منتج.' } },
    { id:'cups88', cover:'assets/img/work/cups88.webp', name:'88 Cups', nameAr:'٨٨ كابس',
      url:'https://cup88-menu.kazemsalah77.workers.dev/', cat:{en:'Café · Menu', ar:'كافيه · منيو'}, year:'2026',
      d:{ en:'The full 88 Cups menu as a site: 221 items in 27 sections, a search box, a cart that keeps the running total, and the shop’s address, hours and WhatsApp.',
          ar:'منيو ٨٨ كابس كامل كموقع: ٢٢١ صنفًا في ٢٧ قسمًا، ومربع بحث، وسلة تحفظ إجمالي الطلب، وعنوان المكان والمواعيد وواتساب.' } },
    { id:'galal', cover:'assets/img/work/galal.webp', name:'Galal Coffee', nameAr:'جلال كوفي',
      url:'https://kazem-salah.github.io/galal-coffee/', cat:{en:'Café · Coffee', ar:'كافيه · قهوة'}, year:'2026',
      d:{ en:'A three-branch coffee brand site with a full-screen hero, menu search, a photo strip of the bar and branch cards that open directly in Google Maps.',
          ar:'موقع كافيه بثلاث فروع مع غلاف بملء الشاشة، وبحث في المنيو، وشريط صور للمقهى، وبطاقات فروع تفتح مباشرة على خرائط جوجل.' } },
    { id:'rawia', cover:'assets/img/work/rawia.webp', name:'Abo Rawia', nameAr:'أبو راويه',
      url:'https://kazem-salah.github.io/abo_rawia-/', cat:{en:'Restaurant · Since 1968', ar:'مطعم · من ١٩٦٨'}, year:'2026',
      d:{ en:'A full menu site for a long-running Alexandria restaurant, including an in-page QR generator so staff can print a scannable code that opens the published menu.',
          ar:'موقع منيو كامل لمطعم عريق في الإسكندرية، يشمل مولّد رموز QR داخل الصفحة لطباعة كود يفتح المنيو المنشور.' } },
    { id:'sham', cover:'assets/img/work/sham.webp', name:'Set Elsham', nameAr:'ست الشام',
      url:'https://setelsham.kazemsalah77.workers.dev', cat:{en:'Restaurant · Ordering', ar:'مطعم · طلبات'}, year:'2026',
      d:{ en:'A complete ordering platform for a Syrian kitchen in Alexandria: two branches with their own menus, delivery zones, offers and coupons, live order tracking, WhatsApp ordering and a protected owner dashboard.',
          ar:'منصة طلبات كاملة لمطبخ سوري في الإسكندرية: فرعان لكل منهما منيو وأرقام دفع، ومناطق توصيل، وعروض وكوبونات، وتتبع مباشر للطلب، مع لوحة تحكم محمية للمالك.' } },
    { id:'aadati', cover:'assets/img/work/aadati.webp', name:'Aadati', nameAr:'عاداتي',
      url:'https://kazem-mohammed.github.io/aadati/', cat:{en:'Habit tracker · Web app', ar:'متتبع عادات · تطبيق ويب'}, year:'2026',
      d:{ en:'A weekly habit tracker in Arabic and English: a Saturday-to-Friday grid, three ready-made schedules, a dashboard built from your own numbers, and no sign-in at all.',
          ar:'متتبع عادات أسبوعي بالعربية والإنجليزية: جدول من السبت للجمعة، وثلاثة جداول جاهزة، وداشبورد مبني على أرقامك، ومن غير تسجيل دخول.' } },
    { id:'masarak-global', cover:'assets/img/work/masarak-global.webp', name:'Masarak Global', nameAr:'مسارك العالمي',
      url:'https://masarak-global-preview.kazemsalah77.workers.dev/', cat:{en:'Jobs · Remote', ar:'وظائف · عن بُعد'}, year:'2026',
      d:{ en:'The global edition of Masarak: pick your country and the site shows the remote jobs open to you, in Arabic or English — 40 countries plus a “Remote — Anywhere” feed.',
          ar:'النسخة العالمية من مسارك: اختار بلدك ويعرض لك الوظائف عن بُعد المتاحة بلغتك — ٤٠ دولة إضافة إلى موجز «عن بُعد — أي مكان».' } },
    { id:'offers', cover:'assets/img/work/offers.webp', name:'Offers', nameAr:'عروض',
      url:'https://offers.kazemsalah77.workers.dev', cat:{en:'Food · Ordering app', ar:'أكل · تطبيق طلبات'}, year:'2026',
      d:{ en:'A price-first food app: set your budget, see the offers around you, order with a code and confirm on WhatsApp — with partner and owner panels behind it. Demo build.',
          ar:'تطبيق طلبات يبدأ بالسعر: حدّد ميزانيتك، شوف العروض القريبة منك، اطلب بكود وأكّد على واتساب — ومعه لوحة للشريك ولوحة للمالك. نسخة تجريبية.' } }
  ];

  /* ---------------- certificates (real, newest first) ---------------- */
  const CERTS = [
    { t:{en:'Digital Marketing training', ar:'تدريب التسويق الرقمي'},
      i:{en:'CREATIVA Portsaid · MCIT · ITIDA · TIEC', ar:'كريتيفا بورسعيد · وزارة الاتصالات · إيتيدا'},
      p:{en:'6 – 7 Nov 2026', ar:'٦ – ٧ نوفمبر ٢٠٢٦'}, h:{en:'14 h', ar:'١٤ ساعة'} },
    { t:{en:'Space Certificate', ar:'Space Certificate'},
      i:{en:'Coca-Cola HBC Egypt · Youth Empowered', ar:'كوكاكولا إتش بي سي مصر · Youth Empowered'},
      p:{en:'8 Sep 2026', ar:'٨ سبتمبر ٢٠٢٦'} },
    { t:{en:'Basic Life Support, CPR & First Aid', ar:'دعم الحياة الأساسي والإنعاش القلبي والإسعافات الأولية'},
      i:{en:'cert.the-paramedics.com', ar:'cert.the-paramedics.com'},
      p:{en:'30 Apr 2026', ar:'٣٠ أبريل ٢٠٢٦'} },
    { t:{en:'AI & Digital Marketing course', ar:'دورة الذكاء الاصطناعي والتسويق الرقمي'},
      i:{en:'CREATIVA Portsaid · MCIT · ITIDA · TIEC', ar:'كريتيفا بورسعيد · وزارة الاتصالات · إيتيدا'},
      p:{en:'29 – 30 Oct 2025', ar:'٢٩ – ٣٠ أكتوبر ٢٠٢٥'}, h:{en:'6 h', ar:'٦ ساعات'} },
    { t:{en:'Digital Marketing workshop', ar:'ورشة التسويق الإلكتروني'},
      i:{en:'Finance for training', ar:'Finance for training'},
      p:{en:'29 – 30 Oct 2025', ar:'٢٩ – ٣٠ أكتوبر ٢٠٢٥'} },
    { t:{en:'Strategic planning, institutional development & leadership', ar:'التخطيط الاستراتيجي والتطوير المؤسسي والقيادة'},
      i:{en:'Leadership Development Institute · Ministry of Higher Education', ar:'معهد إعداد القادة · وزارة التعليم العالي'},
      p:{en:'1 – 12 Oct 2025', ar:'١ – ١٢ أكتوبر ٢٠٢٥'} },
    { t:{en:'Sales course', ar:'دورة المبيعات'},
      i:{en:'CREATIVA Portsaid · MCIT · ITIDA · TIEC', ar:'كريتيفا بورسعيد · وزارة الاتصالات · إيتيدا'},
      p:{en:'24 Apr – 2 May 2025', ar:'٢٤ أبريل – ٢ مايو ٢٠٢٥'}, h:{en:'28 h', ar:'٢٨ ساعة'} },
    { t:{en:'Freelancing course', ar:'دورة العمل الحر'},
      i:{en:'CREATIVA Portsaid · MCIT · ITIDA · TIEC', ar:'كريتيفا بورسعيد · وزارة الاتصالات · إيتيدا'},
      p:{en:'24 – 27 Apr 2025', ar:'٢٤ – ٢٧ أبريل ٢٠٢٥'}, h:{en:'21 h', ar:'٢١ ساعة'} },
    { t:{en:'Digital Marketing — 35-hour course', ar:'التسويق الرقمي — دورة ٣٥ ساعة'},
      i:{en:'CREATIVA Portsaid · MCIT · ITIDA · TIEC', ar:'كريتيفا بورسعيد · وزارة الاتصالات · إيتيدا'},
      p:{en:'15 – 21 Mar 2025', ar:'١٥ – ٢١ مارس ٢٠٢٥'}, h:{en:'35 h', ar:'٣٥ ساعة'} },
    { t:{en:'DevFest On Campus Port Said 2023', ar:'DevFest On Campus بورسعيد ٢٠٢٣'},
      i:{en:'Google Developer Student Clubs · Port Said University', ar:'GDSC · جامعة بورسعيد'},
      p:{en:'25 Dec 2023', ar:'٢٥ ديسمبر ٢٠٢٣'} }
  ];

  /* ---------------- tech + socials ---------------- */
  const TECH = [
    { g:'&lt;/&gt;', l:'HTML & CSS' }, { g:'JS', l:'JavaScript' }, { g:'Py', l:'Python' },
    { g:'FL', l:'Flask' }, { g:'PG', l:'PostgreSQL' }, { g:'ML', l:'scikit-learn' },
    { g:'FD', l:'Flutter' }, { g:'BI', l:'Power BI' }, { g:'GA', l:'Google Analytics' },
    { g:'Ads', l:'Meta Ads' }, { g:'CF', l:'Cloudflare Workers' }, { g:'GH', l:'GitHub' }
  ];
  const SOCIALS = [
    { k:'in', label:'LinkedIn', url:'https://www.linkedin.com/in/kazem-mohamed' },
    { k:'GH', label:'GitHub', url:'https://github.com/kazem-mohammed' },
    { k:'WA', label:'WhatsApp', url:'https://wa.me/201115116456' },
    { k:'IG', label:'Instagram', url:'https://www.instagram.com/kazem.salah.3' },
    { k:'FB', label:'Facebook', url:'https://www.facebook.com/share/1HZuuNx31K/' },
    { k:'TT', label:'TikTok', url:'https://www.tiktok.com/@kazem__salah' },
    { k:'SC', label:'Snapchat', url:'https://www.snapchat.com/add/kazem_salah22' }
  ];
  const STRIP = ['Beetle Coffee','88 Cups','Galal Coffee','Abo Rawia','Set Elsham','VokePOS','Masarak','PhishScope'];

  /* ---------------- state ---------------- */
  let lang = 'en';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const s = q || localStorage.getItem('ks-lang');
    if (s === 'ar' || s === 'en') lang = s;
  } catch (e) {}
  const L = o => (o && (o[lang] || o.en)) || '';
  const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
  const $ = s => document.querySelector(s);

  /* ---------------- renderers ---------------- */
  function renderWork() {
    const grid = $('#workGrid');
    if (!grid) return;
    grid.innerHTML = PROJECTS.map((p, i) => `
      <a class="proj${i < 6 ? '' : ' proj-more'}" href="${p.url}" target="_blank" rel="noopener">
        <div class="proj-media">
          <img src="${p.cover}" alt="${p.name}" width="900" height="562" loading="lazy" decoding="async">
          <span class="proj-tag">${L(p.cat)}</span>
        </div>
        <div class="proj-body">
          <h3><span>${lang === 'ar' ? p.nameAr : p.name}</span>
            <svg class="arrow-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></h3>
          <p>${L(p.d)}</p>
          <div class="meta"><span>${p.year}</span> · <span>${lang === 'ar' ? 'مشروع منشور' : 'Live project'}</span></div>
        </div>
      </a>`).join('');
    const btn = $('#workToggle');
    const expanded = grid.classList.contains('expanded');
    btn.setAttribute('aria-expanded', String(expanded));
    btn.querySelector('span').textContent = expanded
      ? t('work.less')
      : t('meta.workAll').replace('{n}', PROJECTS.length);
  }

  function renderCerts() {
    const box = $('#certGrid');
    if (!box) return;
    box.innerHTML = CERTS.map(c => `
      <article class="cert">
        <span class="seal" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="9" r="5"/><path d="m8.5 13.5-1 7 4.5-2.4 4.5 2.4-1-7"/></svg>
        </span>
        <div>
          <h3>${L(c.t)}</h3>
          <div class="iss">${L(c.i)}</div>
          <div class="when"><b>${L(c.p)}</b>${c.h ? '<span>· ' + L(c.h) + '</span>' : ''}</div>
        </div>
      </article>`).join('');
  }

  function renderTech() {
    const row = $('#techRow');
    if (!row) return;
    row.innerHTML = TECH.map(x => `<div class="tech"><span class="glyph" aria-hidden="true">${x.g}</span><span>${x.l}</span></div>`).join('');
  }

  function renderSocials() {
    const box = $('#socials');
    if (!box) return;
    box.innerHTML = SOCIALS.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}"><span style="font-size:10.5px;font-weight:700;letter-spacing:.02em">${s.k}</span></a>`).join('');
  }

  function renderStrip() {
    const track = $('#marqueeTrack');
    if (!track) return;
    const items = STRIP.concat(STRIP).map(n => `<span>${n}</span>`).join('');
    track.innerHTML = items;
  }

  /* ---------------- language ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const k = el.getAttribute('data-i18n-ph');
      if (I18N[lang][k] !== undefined) el.placeholder = I18N[lang][k];
    });
    const ll = $('#langLabel');
    if (ll) ll.textContent = lang === 'ar' ? 'EN' : 'عربي';
    renderWork(); renderCerts(); renderTech(); renderSocials(); renderStrip();
    try { localStorage.setItem('ks-lang', lang); } catch (e) {}
  }

  const langBtn = $('#langBtn');
  if (langBtn) langBtn.addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); });

  /* ---------------- header + nav ---------------- */
  const header = $('#header');
  const sections = ['top','about','services','work','process','certs','contact'];
  const navLinks = document.querySelectorAll('.nav-links a');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
    let current = 'top';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) current = id;
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- mobile menu ---------------- */
  const burger = $('#burger');
  const menu = $('#mobileMenu');
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('open');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); }
    document.body.style.overflow = '';
  }
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ---------------- reveal + counters ---------------- */
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (!target) return;
    const dur = 1100, t0 = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            e.target.querySelectorAll('[data-count]').forEach(animateCount);
            if (e.target.hasAttribute('data-count')) animateCount(e.target);
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;
  function observeReveals() {
    document.querySelectorAll('.reveal:not(.in)').forEach(el => { if (io) io.observe(el); else el.classList.add('in'); });
  }

  /* ---------------- work toggle ---------------- */
  const workToggle = $('#workToggle');
  if (workToggle) {
    workToggle.addEventListener('click', () => {
      const grid = $('#workGrid');
      grid.classList.toggle('expanded');
      workToggle.setAttribute('aria-expanded', String(grid.classList.contains('expanded')));
      workToggle.querySelector('span').textContent = grid.classList.contains('expanded') ? t('work.less') : t('meta.workAll').replace('{n}', PROJECTS.length);
      if (grid.classList.contains('expanded')) {
        grid.querySelectorAll('.proj-more img').forEach(img => { img.loading = 'lazy'; });
      }
    });
  }

  /* ---------------- contact form → mailto ---------------- */
  const form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const project = form.elements['project'].value.trim();
      const msg = form.elements['message'].value.trim();
      if (!name || !email || !msg) {
        const first = !name ? form.elements['name'] : (!email ? form.elements['email'] : form.elements['message']);
        first.focus();
        first.style.borderColor = 'rgba(220,60,90,.6)';
        setTimeout(() => { first.style.borderColor = ''; }, 1600);
        return;
      }
      const subject = (project ? project + ' — ' : '') + 'Portfolio enquiry from ' + name;
      const body = msg + '\n\n— ' + name + '\n' + email;
      window.location.href = 'mailto:kazemsalah77@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------------- boot ---------------- */
  applyLang();
  document.querySelectorAll('.js-proj-count').forEach(el => {
    el.setAttribute('data-count', String(PROJECTS.length));
    el.textContent = String(PROJECTS.length);
  });
  observeReveals();
  const mo = new MutationObserver(() => observeReveals());
  mo.observe(document.body, { childList: true, subtree: true });
})();
