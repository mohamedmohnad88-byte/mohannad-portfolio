/* ============================================================
   DATA.JS — All bilingual content for Mohannad Mohamed portfolio
   ============================================================ */

const PORTFOLIO_DATA = {

  en: {
    dir: 'ltr',
    lang: 'en',
    label: 'EN',

    nav: {
      logo: 'MOHANNAD',
      about: 'About',
      work: 'Work',
      motion: 'Motion Lab',
      services: 'Services',
      contact: 'Contact'
    },

    hero: {
      name: 'Mohannad Mohamed',
      nameLines: ['Mohannad', 'Mohamed'],
      tagline: 'Creative Developer',
      sub: 'Building digital experiences from Egypt',
      meta: ['Science Stream', 'Class of 2027', 'Egypt'],
      scroll: 'Scroll to Explore'
    },

    about: {
      label: '01 — About',
      headline: 'Building the <span class="accent">digital void</span>.',
      p1: 'Final-year science student (Class of 2027) from Egypt. I build web projects, interactive tools, and creative experiences using modern development workflows and AI-assisted coding. I also edit short-form video.',
      p2: 'Deeply interested in cybersecurity, code art, ASCII aesthetics, and game development. Currently pursuing a path toward a Computer Science degree.',
      interestsLabel: 'Creative Interests',
      interests: ['Cybersecurity', 'Code Art & ASCII', 'Game Development', 'Video Editing', 'WebGL / Three.js']
    },

    work: {
      label: '02 — Selected Work',
      subtitle: 'Experiments, prototypes, and shipped projects'
    },

    projects: [
      {
        num: '01',
        title: 'VOIDFALL',
        desc: 'Browser-based multiplayer FPS prototype. Authoritative multiplayer architecture with real-time synchronization.',
        tech: ['Three.js', 'Node.js', 'Socket.IO', 'JavaScript'],
        status: 'Prototype',
        link: 'https://github.com/mohamedmohnad88-byte/VOIDFALL',
        linkLabel: 'View on GitHub'
      },
      {
        num: '02',
        title: 'DR_M LE PARFUM',
        desc: 'Cinematic product landing page focused on visual storytelling and premium brand presentation.',
        tech: ['Frontend', 'WebGL', 'UI/UX', 'Motion'],
        status: 'Live',
        link: 'https://mohamedmohnad88-byte.github.io/dr-m-le-parfum/',
        linkLabel: 'Live Site'
      },
      {
        num: '03',
        title: 'THE VOID',
        desc: 'Arabic-first digital web archive. RTL-first architecture with bilingual support and experimental archival identity.',
        tech: ['RTL', 'Arabic', 'Bilingual', 'Web Archive'],
        status: 'In Progress',
        link: '',
        linkLabel: 'In Progress'
      },
      {
        num: '04',
        title: 'ALPHA HOUSE',
        desc: '[One line about it]',
        tech: ['Real Estate', 'Frontend'],
        status: 'Concept',
        link: '',
        linkLabel: 'Coming Soon'
      }
    ],

    skills: {
      label: '03 — Expertise',
      subtitle: 'Technical Capabilities',
      groups: [
        {
          title: 'Core',
          items: ['HTML5 / CSS3', 'JavaScript (ES6+)', 'Python Fundamentals']
        },
        {
          title: 'Creative',
          items: ['Three.js / WebGL', 'GSAP / Motion Design', 'CapCut / Video Editing', 'AI-Assisted Workflows']
        },
        {
          title: 'Building',
          items: ['Node.js', 'Socket.IO', 'Responsive Design', 'Accessibility']
        }
      ]
    },

    philosophy: {
      label: '04 — Philosophy',
      headline: 'I build <span class="accent">deliberately</span>.',
      text: 'Every project starts with a question: what problem does this solve, or what feeling does it create? I prioritize clarity of intent over complexity of implementation. The strongest work comes from restraint — knowing what to leave out is as important as knowing what to build.'
    },

    motion: {
      label: '05 — Motion Lab',
      subtitle: 'Experiments in kinetic design',
      intro: 'A collection of self-initiated visual studies exploring motion graphics, kinetic typography, and procedural aesthetics. These are original concept studies, not client work.'
    },

    motionItems: [
      {
        title: 'Kinetic Type Study',
        desc: 'Character-level animation experiment with custom easing curves and staggered reveals.',
        type: 'concept',
        demoType: 'kinetic-type'
      },
      {
        title: 'Particle Grid',
        desc: 'Procedural particle system responding to pointer position with spring physics.',
        type: 'concept',
        demoType: 'particle-grid'
      },
      {
        title: 'Glitch Typography',
        desc: 'Text distortion effects using canvas-based noise and RGB channel separation.',
        type: 'concept',
        demoType: 'glitch-text'
      },
      {
        title: 'ASCII Pulse',
        desc: 'ASCII art rendered in real-time, pulsing with a wave-like modulation.',
        type: 'concept',
        demoType: 'ascii-pulse'
      }
    ],

    motionNote: 'Live, procedural experiments rendered in your browser — original concept studies, not client work. Video slots below are ready for MP4/WebM drop-ins.',

    motionCategories: [
      { title: 'Motion Graphics', desc: 'Animated sequences for brands, products, and digital campaigns.' },
      { title: 'Kinetic Typography', desc: 'Text that moves with intent — rhythm, weight, and emphasis.' },
      { title: 'Product Commercials', desc: 'Short cinematic product stories built for social and web.' },
      { title: 'Brand Animations', desc: 'Cinematic logo and brand motion systems.' },
      { title: 'Logo Animation', desc: 'Signature logo reveals and stings.' },
      { title: 'UI Motion Design', desc: 'Interface motion that feels premium and responsive.' },
      { title: 'Digital Advertising', desc: 'Attention-aware creative for paid and organic channels.' },
      { title: 'Creative VFX', desc: 'Experimental visual effects and procedural looks.' },
      { title: 'Short-form Editing', desc: 'Fast-paced edits for TikTok, Reels, and Shorts.' }
    ],

    showcase: {
      label: '06 — Web Experiences',
      subtitle: 'The kinds of websites I can build',
      intro: 'Select a category to preview the concept, its features, and the technologies. Live links open real, shipped work where it exists.',
      items: [
        {
          num: '01', title: 'Product Landing Page', kind: 'live',
          desc: 'High-conversion product page with cinematic motion and a strong brand story.',
          features: ['Cinematic hero', 'Product storytelling', 'Conversion CTA', 'Fast & responsive'],
          tech: ['Frontend', 'WebGL', 'Motion'],
          link: 'https://mohamedmohnad88-byte.github.io/dr-m-le-parfum/', linkLabel: 'Open DR_M LE PARFUM',
          embedUrl: 'https://mohamedmohnad88-byte.github.io/dr-m-le-parfum/'
        },
        {
          num: '02', title: 'Personal Portfolio', kind: 'concept',
          desc: 'A creative developer identity — exactly like this site.',
          features: ['3D hero', 'Bilingual RTL/LTR', 'Custom cursor', 'Motion system'],
          tech: ['Three.js', 'GSAP', 'Bilingual'],
          link: '', linkLabel: 'This site is the demo'
        },
        {
          num: '03', title: 'Business Website', kind: 'concept',
          desc: 'A clean corporate presence with strong visual hierarchy.',
          features: ['Services & team', 'Lead capture', 'SEO', 'Accessibility'],
          tech: ['HTML / CSS / JS', 'Semantic', 'Fast'],
          link: '', linkLabel: ''
        },
        {
          num: '04', title: 'Real-Estate Website', kind: 'progress',
          desc: 'The ALPHA HOUSE direction — premium property presentation.',
          features: ['Property showcase', 'Media galleries', 'Enquiry flow', 'Maps'],
          tech: ['Frontend', 'Media', 'UI/UX'],
          link: '', linkLabel: 'In progress'
        },
        {
          num: '05', title: 'Interactive 3D Website', kind: 'concept',
          desc: 'WebGL-driven experiences that respond to input in real time.',
          features: ['Three.js scenes', 'Pointer interaction', 'Adaptive quality', 'Fallbacks'],
          tech: ['Three.js', 'WebGL', 'GSAP'],
          link: 'https://github.com/mohamedmohnad88-byte/VOIDFALL', linkLabel: 'See VOIDFALL tech'
        },
        {
          num: '06', title: 'Digital Experience', kind: 'concept',
          desc: 'Immersive scrollytelling and data-driven moments.',
          features: ['Scroll narratives', 'Parallax', 'Data viz', 'Micro-interactions'],
          tech: ['GSAP', 'ScrollTrigger', 'Canvas'],
          link: '', linkLabel: ''
        },
        {
          num: '07', title: 'Promotional Website', kind: 'concept',
          desc: 'Campaign microsites with a strong creative hook.',
          features: ['Bold art direction', 'Launch teasers', 'Shareable moments', 'A/B hooks'],
          tech: ['Frontend', 'Motion', 'Brand'],
          link: '', linkLabel: ''
        },
        {
          num: '08', title: 'Arabic-First Bilingual Site', kind: 'progress',
          desc: 'The THE VOID direction — RTL-first, bilingual architecture.',
          features: ['RTL/LTR switch', 'Arabic typography', 'Bilingual content', 'Correct mirroring'],
          tech: ['RTL', 'i18n', 'Arabic type'],
          link: '', linkLabel: 'In progress'
        }
      ]
    },

    services: {
      label: '07 — What I Build',
      subtitle: 'Available services',
      items: [
        { icon: '◈', title: 'Landing Pages', desc: 'High-conversion product pages with cinematic motion and strong visual identity.' },
        { icon: '◈', title: 'Interactive Experiences', desc: 'WebGL / Three.js based experiences that respond to user input in real-time.' },
        { icon: '◈', title: 'Bilingual Web Projects', desc: 'Arabic-first or bilingual sites with proper RTL/LTR architecture.' },
        { icon: '◈', title: 'Motion & Video', desc: 'Short-form video editing, kinetic typography, and motion graphics for digital platforms.' },
        { icon: '◈', title: 'Game Prototypes', desc: 'Browser-based multiplayer and single-player game experiments.' },
        { icon: '◈', title: 'AI-Assisted Development', desc: 'Rapid prototyping and tool-building using AI coding workflows.' }
      ]
    },

    inquiry: {
      label: '08 — Have an Idea?',
      headline: 'Let\'s build<br>something <span class="accent">real</span>.',
      sub: 'I take on projects that interest me. The best way to start is a short message describing what you want to make.',
      cta: 'Start a Conversation',
      formTitle: 'Project Inquiry',
      formSub: 'Choose what you\'re looking for, write a few words, and send via Telegram.',
      selectLabel: 'Project Type',
      selectOptions: ['Landing Page', 'Web Experience', 'Bilingual Site', 'Motion / Video', 'Game Prototype', 'Other'],
      messageLabel: 'Tell me about it',
      messagePlaceholder: 'What do you want to build?',
      sendLabel: 'Open Telegram with this message',
      footerNote: 'I respond within 48 hours.'
    },

    contact: {
      label: 'Contact',
      telegram: { handle: '@ump_h', link: 'https://t.me/ump_h', label: 'Telegram' },
      tiktok: { handle: '@ump_l', link: 'https://tiktok.com/@ump_l', label: 'TikTok' },
      whatsapp: { handle: 'hk.1', link: '', linkNote: 'TODO — add your WhatsApp number here (wa.me/<number>)', label: 'WhatsApp' },
      github: { handle: 'mohamedmohnad88-byte', link: 'https://github.com/mohamedmohnad88-byte', label: 'GitHub' }
    },

    footer: {
      left: '© 2027 Mohannad Mohamed. Built with intention.',
      right: 'Science Stream / Class of 2027 / Egypt'
    }
  },

  ar: {
    dir: 'rtl',
    lang: 'ar',
    label: 'ع',

    nav: {
      logo: 'محمد',
      about: 'عني',
      work: 'أعمالي',
      motion: 'مختبر الحركة',
      services: 'خدماتي',
      contact: 'تواصل'
    },

    hero: {
      name: 'محمد مهنّد',
      nameLines: ['محمد', 'مهنّد'],
      tagline: 'مطوّر إبداعي',
      sub: 'أبني تجارب رقمية من مصر',
      meta: ['شعبة علوم', 'دفعة ٢٠٢٧', 'مصر'],
      scroll: 'مرّر للاستكشاف'
    },

    about: {
      label: '٠١ — عني',
      headline: 'أبني <span class="accent">الرقمي</span> بنفسي.',
      p1: 'طالب علوم في الصف الأخير (تخريج ٢٠٢٧) من مصر. أبني مشاريع ويب، أدوات تفاعلية، وتجارب إبداعية باستخدام تقنيات تطوير حديثة وأدوات برمجية بالذكاء الاصطناعي. أعمل أيضاً على تحرير الفيديو القصير.',
      p2: 'مهتمّ بشكلٍ عميق بالأمن السيبراني، فنّ الكود، جماليات ASCII، وتطوير الألعاب. أتجه حالياً نحو درجة في علوم الحاسب.',
      interestsLabel: 'اهتمامات إبداعية',
      interests: ['الأمن السيبراني', 'فنّ الكود و ASCII', 'تطوير الألعاب', 'تحرير الفيديو', 'WebGL / Three.js']
    },

    work: {
      label: '٠٢ — أعمال مختارة',
      subtitle: 'تجارب، نماذج أولية، ومشاريع منشورة'
    },

    projects: [
      {
        num: '٠١',
        title: 'VOIDFALL',
        desc: 'نموذج أولي لقتال أول شخص (FPS) في المتصفح على عدة لاعبين. معمارية خادَم مرجعيّة (Authoritative) بمزامنة لحظية.',
        tech: ['Three.js', 'Node.js', 'Socket.IO', 'JavaScript'],
        status: 'نموذج أولي',
        link: 'https://github.com/mohamedmohnad88-byte/VOIDFALL',
        linkLabel: 'على GitHub'
      },
      {
        num: '٠٢',
        title: 'DR_M LE PARFUM',
        desc: 'صفحة هبوط سينمائية لمنتج. تركيز على السرد البصري وتقديم العلامة التجارية بمعايير عالية.',
        tech: ['تصميم واجهات', 'WebGL', 'UI/UX', 'حركة'],
        status: 'مُنفَّذ',
        link: 'https://mohamedmohnad88-byte.github.io/dr-m-le-parfum/',
        linkLabel: 'شاهد الموقع'
      },
      {
        num: '٠٣',
        title: 'THE VOID',
        desc: 'أرشيف ويب رقمي بالعربية أولاً. معمارية RTL مع دعم اللغتين وهوية أرشيفية تجريبية.',
        tech: ['RTL', 'عربي', 'ثنائي اللغة', 'أرشيف'],
        status: 'قيد التنفيذ',
        link: '',
        linkLabel: 'قيد التنفيذ'
      },
      {
        num: '٠٤',
        title: 'ALPHA HOUSE',
        desc: '[سطر عن المشروع]',
        tech: ['عقارات', 'تصميم واجهات'],
        status: 'فكرة',
        link: '',
        linkLabel: 'قريباً'
      }
    ],

    skills: {
      label: '٠٣ — مهاراتي',
      subtitle: 'القدرات التقنية',
      groups: [
        {
          title: 'أساسيات',
          items: ['HTML5 / CSS3', 'JavaScript', 'Python']
        },
        {
          title: 'إبداعية',
          items: ['Three.js / WebGL', 'GSAP / تصميم حركة', 'CapCut / تحرير فيديو', 'تطوير بالذكاء الاصطناعي']
        },
        {
          title: 'بناء',
          items: ['Node.js', 'Socket.IO', 'تصميم متجاوب', 'إتاحة']
        }
      ]
    },

    philosophy: {
      label: '٠٤ — فلسفتي',
      headline: 'أبني <span class="accent">بعناية</span>.',
      text: 'كل مشروع يبدأ بسؤال: ماذا يحلّ هذا المشروع؟ أو أي إحساس يخلق؟ أضع الأولوية لوضوح النية على تعقيد التنفيذ. أقوى الأعمال تأتي من التقييد — معرفة ما يجب حذفه كما هي معرفة ما يجب بناؤه.'
    },

    motion: {
      label: '٠٥ — مختبر الحركة',
      subtitle: 'تجارب في التصميم الحركي',
      intro: 'مجموعة دراسات بصرية ذاتية استكشفت الحركة والخطوط الحركية والجماليات الإجرائية. هذه دراسات مفاهيمية أصلية، وليست أعمالاً لعملاء.'
    },

    motionItems: [
      {
        title: 'دراسة الخط الحركي',
        desc: 'تجربة حركة على مستوى الحروف مع منحنيات تسريع مخصصة.',
        type: 'فكرة',
        demoType: 'kinetic-type'
      },
      {
        title: 'شبكة الجسيمات',
        desc: 'نظام جسيمات إجرائي يستجيب لموضع المؤشر بفيزياء نوابض.',
        type: 'فكرة',
        demoType: 'particle-grid'
      },
      {
        title: 'النص المتقطع',
        desc: 'تأثيرات تشويش النص باستخدام الضوضاء وفصل قنوات RGB.',
        type: 'فكرة',
        demoType: 'glitch-text'
      },
      {
        title: 'نبض ASCII',
        desc: 'فن ASCII يُعرض لحظياً مع نبض موجي.',
        type: 'فكرة',
        demoType: 'ascii-pulse'
      }
    ],

    motionNote: 'تجارب إجرائية حيّة تُعرض داخل متصفحك — دراسات مفاهيمية أصلية وليست أعمالاً لعملاء. فتحات الفيديو بالأسفل جاهزة لإضافة ملفات MP4/WebM.',

    motionCategories: [
      { title: 'موشن جرافيكس', desc: 'سلاسل متحركة للعلامات والمنتجات والحملات الرقمية.' },
      { title: 'خطوط حركية', desc: 'نص يتحرك بنية — إيقاع، وزن، وتأكيد.' },
      { title: 'إعلانات منتجات', desc: 'قصص سينمائية قصيرة للمنتجات على السوشيال والويب.' },
      { title: 'حركة العلامات', desc: 'أنظمة حركة سينمائية للشعارات والهويات.' },
      { title: 'أنيميشن الشعارات', desc: 'إظهارات وتوقيعات مميزة للشعارات.' },
      { title: 'حركة الواجهات', desc: 'حركة واجهات تجعل التجربة فاخرة وسلسة.' },
      { title: 'إعلانات رقمية', desc: 'إبداع موجه لجذب الانتباه للقنوات المدفوعة والطبيعية.' },
      { title: 'تأثيرات بصرية', desc: 'تأثيرات بصرية تجريبية وإجرائية.' },
      { title: 'مونتاج قصير', desc: 'مونتاج سريع الإيقاع لتيك توك وريلز وشورتس.' }
    ],

    showcase: {
      label: '٠٦ — تجارب الويب',
      subtitle: 'أنواع المواقع اللي أقدر أبنيها',
      intro: 'اختر فئة لتشوف المفهوم، المميزات، والتقنيات. الروابط الحية تفتح أعمالاً حقيقية منُنشَرة.',
      items: [
        {
          num: '٠١', title: 'صفحة هبوط لمنتج', kind: 'live',
          desc: 'صفحة منتج عالية التحويل بحركة سينمائية وقصة علامة تجارية قوية.',
          features: ['هиро سينمائي', 'سرد المنتج', 'دعوة للتحويل', 'سريع ومتجاوب'],
          tech: ['واجهات أمامية', 'WebGL', 'حركة'],
          link: 'https://mohamedmohnad88-byte.github.io/dr-m-le-parfum/', linkLabel: 'افتح DR_M LE PARFUM',
          embedUrl: 'https://mohamedmohnad88-byte.github.io/dr-m-le-parfum/'
        },
        {
          num: '٠٢', title: 'بويتريو شخصي', kind: 'concept',
          desc: 'هوية مطوّر إبداعي — بالظبط زي الموقع اللي إنت عليه.',
          features: ['هиро ثلاثي الأبعاد', 'ثنائي اللغة RTL/LTR', 'مؤشر مخصص', 'نظام حركة'],
          tech: ['Three.js', 'GSAP', 'ثنائي اللغة'],
          link: '', linkLabel: 'هذا الموقع هو العرض'
        },
        {
          num: '٠٣', title: 'موقع شركة', kind: 'concept',
          desc: 'حضور مؤسسي نظيف بتركيه بصرية واضحة.',
          features: ['خدمات وفريق', 'جمع العملاء', 'SEO', 'إتاحة'],
          tech: ['HTML / CSS / JS', 'دلالات', 'سرعة'],
          link: '', linkLabel: ''
        },
        {
          num: '٠٤', title: 'موقع عقارات', kind: 'progress',
          desc: 'اتجاه ALPHA HOUSE — عرض عقاري فاخر.',
          features: ['عرض الوحدات', 'مكتبات وسائط', 'مسار الاستفسار', 'خرائط'],
          tech: ['واجهات أمامية', 'وسائط', 'UI/UX'],
          link: '', linkLabel: 'قيد التنفيذ'
        },
        {
          num: '٠٥', title: 'موقع ثلاثي الأبعاد تفاعلي', kind: 'concept',
          desc: 'تجارب WebGL تستجيب لإدخال المستخدم لحظياً.',
          features: ['مشاهد Three.js', 'تفاعل بالماوس', 'جودة متكيفة', 'بدائل احتياطية'],
          tech: ['Three.js', 'WebGL', 'GSAP'],
          link: 'https://github.com/mohamedmohnad88-byte/VOIDFALL', linkLabel: 'شوف تقنية VOIDFALL'
        },
        {
          num: '٠٦', title: 'تجربة رقمية', kind: 'concept',
          desc: 'سرد تفاعلي بالتمرير ولحظات قائمة على البيانات.',
          features: ['حكايات تمرير', 'بارالاكس', 'رسوم بيانية', 'تفاعلات دقيقة'],
          tech: ['GSAP', 'ScrollTrigger', 'Canvas'],
          link: '', linkLabel: ''
        },
        {
          num: '٠٧', title: 'موقع ترويجي', kind: 'concept',
          desc: 'مواقع حملة صغيرة بقطعة إبداعية قوية.',
          features: ['اتجاه فني جريء', 'مسارب إطلاق', 'لحظات قابلة للمشاركة', 'خطافات'],
          tech: ['واجهات أمامية', 'حركة', 'علامة'],
          link: '', linkLabel: ''
        },
        {
          num: '٠٨', title: 'موقع عربي ثنائي اللغة', kind: 'progress',
          desc: 'اتجاه THE VOID — معمارية RTL أولاً مع دعم اللغتين.',
          features: ['تبديل RTL/LTR', 'خطوط عربية', 'محتوى ثنائي', 'انعكاس صحيح'],
          tech: ['RTL', 'i18n', 'طباعة عربية'],
          link: '', linkLabel: 'قيد التنفيذ'
        }
      ]
    },

    services: {
      label: '٠٧ — ما أبنيه',
      subtitle: 'الخدمات المتاحة',
      items: [
        { icon: '◈', title: 'صفحات الهبوط', desc: 'صفحات منتج عالية التحويل مع حركة سينمائية وهوية بصرية قوية.' },
        { icon: '◈', title: 'تجارب تفاعلية', desc: 'تجارب WebGL / Three.js تستجيب لإدخال المستخدم لحظياً.' },
        { icon: '◈', title: 'مشاريع ثنائية اللغة', desc: 'مواقع عربية أو ثنائية اللغة بمعمارية RTL/LTR صحيحة.' },
        { icon: '◈', title: 'حركة وفيديو', desc: 'تحرير فيديو قصير، خطوط حركية، وموشن جرافيكس للمنصات الرقمية.' },
        { icon: '◈', title: 'ألعاب تجريبية', desc: 'نماذج أولية لألعاب في المتصفح، فردي أو جماعي.' },
        { icon: '◈', title: 'تطوير بالذكاء الاصطناعي', desc: 'بناء أدوات سريعة باستخدام أدوات البرمجة بالذكاء الاصطناعي.' }
      ]
    },

    inquiry: {
      label: '٠٨ — عندك فكرة؟',
      headline: 'خلّينا نبني<br>شيء <span class="accent">حقيقي</span>.',
      sub: 'أشتغل على المشاريع اللي بتشدّني. أفضل طريقة تبدأ هي رسالة قصيرة بتوصف فيها اللي عايز تعملها.',
      cta: 'ابدأ المحادثة',
      formTitle: 'استفسار عن مشروع',
      formSub: 'اختار نوع المشروع اللي عايزه، اكتب شوية شوية، وبعت عبر تيليجرام.',
      selectLabel: 'نوع المشروع',
      selectOptions: ['صفحة هبوط', 'تجربة ويب', 'موقع ثنائي اللغة', 'حركة / فيديو', 'لعبة تجريبية', 'تاني'],
      messageLabel: 'قولي فكرتك',
      messagePlaceholder: 'إيه اللي عايز تبنيه؟',
      sendLabel: 'افتح تيليجرام بالرسالة دي',
      footerNote: 'بردّ في خلال ٤٨ ساعة.'
    },

    contact: {
      label: 'تواصل',
      telegram: { handle: '@ump_h', link: 'https://t.me/ump_h', label: 'تيليجرام' },
      tiktok: { handle: '@ump_l', link: 'https://tiktok.com/@ump_l', label: 'تيك توك' },
      whatsapp: { handle: 'hk.1', link: '', linkNote: 'TODO — أضف رقم واتساب هنا (wa.me/الرقم)', label: 'واتساب' },
      github: { handle: 'mohamedmohnad88-byte', link: 'https://github.com/mohamedmohnad88-byte', label: 'جي تي هب' }
    },

    footer: {
      left: '© ٢٠٢٧ محمد مهنّد. مبنيّ بعناية.',
      right: 'علوم / دفعة ٢٠٢٧ / مصر'
    }
  }
};

// Expose globally
window.PORTFOLIO_DATA = PORTFOLIO_DATA;
