/* ==========================================================================
   BERKAY AKBULUT — PORTFOLIO INTERACTIVITY & I18N
   Pure Vanilla JS (ES6+) — Ready for GitHub Pages
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. TRANSLATION DICTIONARY (TR Default / EN)
  ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    tr: {
      pageTitle: 'Berkay Akbulut — Portföy',
      'hero.title': 'Yazılım Geliştirici • IT Sistem Uzmanı Adayı • 3D Asset Tasarımcısı',
      'hero.cta': 'Beni Tanı',

      'nav.about': 'Hakkımda',
      'nav.projects': 'Projeler',
      'nav.experience': 'Deneyim',
      'nav.contact': 'İletişim',

      'about.eyebrow': '01 // HAKKIMDA',
      'about.heading': 'Hakkımda & Teknoloji Yığını',
      'about.status': 'Balıkesir Üniversitesi • Bilgisayar Programcılığı',
      'about.bio':
        'Balıkesir Üniversitesi Bilgisayar Programcılığı öğrencisiyim. Yazılım geliştirme, kurumsal BT altyapısı ve oyun motorlarına uyumlu low-poly 3D modelleme alanlarını birleştirerek işlevsel ve görsel açıdan güçlü projeler üretiyorum.',
      'about.bioExtra':
        'Gerçek zamanlı ağ uygulamaları, yapay zeka destekli belge sistemleri, kurumsal sunucu/sanallaştırma yönetimi ve Blender ile optimize edilmiş 3D oyun varlıkları geliştirerek disiplinler arası çözümler oluşturuyorum.',
      'about.pillar1Title': 'Yazılım & AI',
      'about.pillar1Desc': 'Full-stack & RAG/ML sistemleri',
      'about.pillar2Title': 'IT Altyapısı',
      'about.pillar2Desc': 'Sunucu, ağ & sanallaştırma',
      'about.pillar3Title': '3D Tasarım',
      'about.pillar3Desc': 'Low-poly oyun varlıkları',

      'skills.software': 'Yazılım & Yapay Zeka',
      'skills.it': 'IT & Sistem Altyapısı',
      'skills.design3d': '3D Tasarım',

      'projects.eyebrow': '02 // PROJELER',
      'projects.heading': 'Öne Çıkan Projeler',
      'projects.filterAll': 'Tümü',
      'projects.filterSoftware': 'Yazılım & AI',
      'projects.filter3d': '3D Tasarım',
      'projects.catSoftware': 'Yazılım & AI',
      'projects.cat3d': '3D Tasarım',
      'projects.rendersBadge': '2 Render',
      'projects.erBadge': 'ER Diyagramı',
      'projects.chartsBadge': '2 Grafik',
      'projects.details': 'Detaylar',

      'proj.chat.title': 'Gerçek Zamanlı Sohbet & P2P İletişim Uygulaması',
      'proj.chat.desc':
        'Node.js, Express ve Socket.IO ile geliştirilen gerçek zamanlı mesajlaşma platformu. Oda kodları, yazıyor göstergesi, okundu bilgisi, koyu/açık tema ve doğrudan dosya/PNG görsel paylaşımı sunar.',

      'proj.rag.title': 'PDF RAG Asistanı',
      'proj.rag.desc':
        'Yüklenen PDF belgelerini analiz eden ve vektör tabanlı Retrieval-Augmented Generation (RAG) mimarisiyle soruları doğru biçimde yanıtlayan yapay zeka asistanı. Belge içeriğinden bağlamsal parçalar çıkararak güvenilir yanıtlar üretir.',

      'proj.blender.title': 'Blender 3D Oyun Varlıkları',
      'proj.blender.desc':
        'Low-poly modelleme, UV açılımı ve manuel shader node kurulumlarıyla oyun motorları için optimize edilmiş özel silah, alet ve ekipmanlar. Şam çeliği bıçak, çivili beyzbol sopası ve özel donanım varlıklarını içerir.',

      'proj.mssql.title': 'Elektronik & Robotik Üretim Veritabanı (MS SQL)',
      'proj.mssql.desc':
        'Elektronik ve robotik üretim süreçleri üzerine modellenmiş ilişkisel veritabanı mimarisi, ER diyagramı ve MS SQL Server 2019 uygulaması. Stok, bileşen, üretim hattı ve kalite takip tablolarını yüksek veri bütünlüğüyle yönetir.',

      'proj.mobilenet.title': 'Hibrit Görüntü Sınıflandırma (MobileNetV2)',
      'proj.mobilenet.desc':
        'Modifiye ve stok araçları ayırt etmek üzere Google Colab üzerinde eğitilen derin öğrenme tabanlı görüntü sınıflandırma modeli. Transfer öğrenme yaklaşımıyla yüksek doğruluk ve hızlı çıkarım performansı hedefler.',

      'proj.bahce.title': 'Bahçe İşleri Otomasyon Sistemi',
      'proj.bahce.desc':
        'C# / .NET Windows Forms ve MS SQL Server ile geliştirilen kapsamlı işletme otomasyon uygulaması. Dashboard özeti, ürün, kategori, müşteri, çalışan, satıcı, nakliyeci ve sipariş yönetimi modüllerini tek arayüzde birleştirir.',

      'exp.eyebrow': '03 // DENEYİM & EĞİTİM',
      'exp.heading': 'Deneyim & Eğitim',
      'exp.typeInternship': 'Staj',
      'exp.typeFreelance': 'Bağımsız',
      'exp.typeEducation': 'Eğitim',

      'exp.item1.date': '2026 (30 İş Günü)',
      'exp.item1.role': 'Zorunlu IT Stajı — Unity Textil (Çorlu)',
      'exp.item1.b1':
        'Egemen ve Extrem ERP sistemlerine destek verildi; Windows Server 2022 ve Proxmox sanallaştırma ortamları yönetildi.',
      'exp.item1.b2':
        'Ağ switch\'leri, güvenlik duvarı MAC adresi filtreleme, NAS cihazları, fiber kablolama, IP kamera/telefon kurulumu ve donanım arıza giderme süreçleri yürütüldü.',

      'exp.item2.date': 'Devam Ediyor',
      'exp.item2.role': 'Bağımsız 3D Asset Tasarımı — Blender',
      'exp.item2.b1':
        'Oyun motorları ve özel sunucular için low-poly optimizasyon, UV haritalama ve prosedürel materyal geliştirme çalışmaları.',

      'exp.item3.date': 'Devam Ediyor',
      'exp.item3.role': 'Balıkesir Üniversitesi Meslek Yüksekokulu',
      'exp.item3.b1': 'Bilgisayar Programcılığı Ön Lisans Programı.',

      'contact.eyebrow': '04 // İLETİŞİM',
      'contact.heading': 'İletişime Geç',
      'contact.subtitle':
        'Yazılım geliştirme, IT sistem altyapısı veya 3D asset projeleri için benimle doğrudan iletişime geçebilirsiniz.',
      'contact.emailLabel': 'E-posta',
      'contact.sendMail': 'E-posta Gönder',
      'contact.copyEmail': 'Kopyala',
      'contact.githubDesc': 'Açık kaynak projelerimi ve kod depolarımı inceleyin.',

      'footer.rights': 'Tüm hakları saklıdır.',
      'footer.backTop': 'Kapak Ekranına Dön',

      'modal.highlights': 'Öne Çıkan Özellikler',
      'modal.viewGithub': "GitHub'da İncele",
      'toast.copied': 'Kopyalandı!'
    },

    en: {
      pageTitle: 'Berkay Akbulut — Portfolio',
      'hero.title': 'Software Developer • Aspiring IT Systems Specialist • 3D Asset Designer',
      'hero.cta': 'Get to Know Me',

      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.contact': 'Contact',

      'about.eyebrow': '01 // ABOUT',
      'about.heading': 'About & Tech Stack',
      'about.status': 'Balıkesir University • Computer Programming',
      'about.bio':
        'Computer Programming student at Balıkesir University. I combine software development, enterprise IT infrastructure, and game-ready low-poly 3D modeling to build functional and visually compelling projects.',
      'about.bioExtra':
        'I bridge disciplines by developing real-time networking applications, AI-powered document assistants, enterprise server/virtualization systems, and optimized 3D game assets in Blender.',
      'about.pillar1Title': 'Software & AI',
      'about.pillar1Desc': 'Full-stack & RAG/ML systems',
      'about.pillar2Title': 'IT Infrastructure',
      'about.pillar2Desc': 'Servers, networking & virtualization',
      'about.pillar3Title': '3D Design',
      'about.pillar3Desc': 'Game-ready low-poly assets',

      'skills.software': 'Software & AI',
      'skills.it': 'IT & Infrastructure',
      'skills.design3d': '3D Design',

      'projects.eyebrow': '02 // PROJECTS',
      'projects.heading': 'Featured Projects',
      'projects.filterAll': 'All',
      'projects.filterSoftware': 'Software & AI',
      'projects.filter3d': '3D Design',
      'projects.catSoftware': 'Software & AI',
      'projects.cat3d': '3D Design',
      'projects.rendersBadge': '2 Renders',
      'projects.erBadge': 'ER Diagram',
      'projects.chartsBadge': '2 Charts',
      'projects.details': 'Details',

      'proj.chat.title': 'Real-Time Chat & P2P Communication App',
      'proj.chat.desc':
        'Built with Node.js, Express, and Socket.IO for low-latency messaging. Features room codes, typing indicators, read receipts, dark/light mode, and direct file/PNG image sharing.',

      'proj.rag.title': 'PDF RAG Assistant',
      'proj.rag.desc':
        'AI-powered document assistant that analyzes uploaded PDFs and answers questions accurately using vector-based Retrieval-Augmented Generation (RAG). Retrieves grounded context chunks for reliable responses.',

      'proj.blender.title': 'Blender 3D Low-Poly Game Assets',
      'proj.blender.desc':
        'Custom weapons, tools, and props optimized for game engines using low-poly modeling, UV unwrapping, and manual shader node setups. Includes a Damascus steel knife, spiked baseball bat, and custom gear.',

      'proj.mssql.title': 'Manufacturing Relational Database (MS SQL)',
      'proj.mssql.desc':
        'Relational database architecture, ER diagram, and MS SQL Server 2019 implementation modeled on an electronics and robotics production workflow. Enforces strict integrity across inventory, components, and production lines.',

      'proj.mobilenet.title': 'Hybrid Image Classification (MobileNetV2)',
      'proj.mobilenet.desc':
        'Deep learning model trained on Google Colab to classify modified vs. stock cars. Leverages transfer learning with MobileNetV2 for strong accuracy and lightweight inference.',

      'proj.bahce.title': 'Garden Supplies Automation System',
      'proj.bahce.desc':
        'Comprehensive desktop business automation app built with C# / .NET Windows Forms and MS SQL Server. Unifies dashboard metrics, product, category, customer, employee, supplier, shipper, and order management in one interface.',

      'exp.eyebrow': '03 // EXPERIENCE & EDUCATION',
      'exp.heading': 'Experience & Education',
      'exp.typeInternship': 'Internship',
      'exp.typeFreelance': 'Independent',
      'exp.typeEducation': 'Education',

      'exp.item1.date': '2026 (30 Working Days)',
      'exp.item1.role': 'Mandatory IT Internship — Unity Textil (Çorlu)',
      'exp.item1.b1':
        'Supported Egemen and Extrem ERP systems; managed Windows Server 2022 and Proxmox virtualization environments.',
      'exp.item1.b2':
        'Configured network switches, firewall MAC address filtering, NAS devices, fiber cabling, IP cameras/phones, and hardware troubleshooting.',

      'exp.item2.date': 'Ongoing',
      'exp.item2.role': 'Independent 3D Asset Design — Blender',
      'exp.item2.b1':
        'Low-poly optimization, UV mapping, and procedural material development for game engines and custom servers.',

      'exp.item3.date': 'Ongoing',
      'exp.item3.role': 'Balıkesir University Vocational School',
      'exp.item3.b1': 'Associate Degree in Computer Programming.',

      'contact.eyebrow': '04 // CONTACT',
      'contact.heading': 'Get in Touch',
      'contact.subtitle':
        'Feel free to reach out directly regarding software development, IT infrastructure, or 3D asset design opportunities.',
      'contact.emailLabel': 'Email',
      'contact.sendMail': 'Send Email',
      'contact.copyEmail': 'Copy',
      'contact.githubDesc': 'Explore my open-source projects and code repositories.',

      'footer.rights': 'All rights reserved.',
      'footer.backTop': 'Back to Cover',

      'modal.highlights': 'Key Highlights',
      'modal.viewGithub': 'View on GitHub',
      'toast.copied': 'Copied!'
    }
  };

  /* Detailed Modal Data per Project */
  const PROJECT_DETAILS = {
    chat: {
      categoryKey: 'projects.catSoftware',
      tags: ['Node.js', 'Express', 'Socket.IO', 'WebSockets', 'P2P'],
      githubUrl: 'https://github.com/BerkayAkbulut480/p2p-sohbet-projesi',
      images: [],
      tr: {
        title: 'Gerçek Zamanlı Sohbet & P2P İletişim Uygulaması',
        summary:
          'Düşük gecikmeli gerçek zamanlı iletişim ve doğrudan dosya paylaşımı odaklı, oda tabanlı web sohbet uygulaması.',
        highlights: [
          'Benzersiz oda kodları ile özel sohbet oturumları oluşturma ve katılma',
          'Canlı "yazıyor..." göstergesi ve mesaj okundu bilgisi senkronizasyonu',
          'Doğrudan dosya ve PNG görsel paylaşımı desteği',
          'Kullanıcı tercihine duyarlı Koyu / Açık tema geçişi'
        ]
      },
      en: {
        title: 'Real-Time Chat & P2P Communication App',
        summary:
          'Room-based web communication application focused on low-latency messaging and direct media sharing.',
        highlights: [
          'Private chat sessions via unique room codes',
          'Live typing indicators and real-time read receipt synchronization',
          'Direct file and PNG image sharing support',
          'Responsive Dark / Light theme toggle'
        ]
      }
    },
    rag: {
      categoryKey: 'projects.catSoftware',
      tags: ['Python', 'RAG / LLM', 'Embeddings', 'Vector Search'],
      githubUrl: 'https://github.com/BerkayAkbulut480/pdf-rag-asistani',
      images: [],
      tr: {
        title: 'PDF RAG Asistanı',
        summary:
          'Büyük PDF dokümanlarını parçalayıp vektör uzayında indeksleyen ve doğal dil sorularını belge kaynaklı yanıtlayan yapay zeka asistanı.',
        highlights: [
          'PDF metin çıkarımı ve anlamsal parçalama (chunking) hattı',
          'Vektör benzerlik araması ile en ilgili bağlamın getirilmesi',
          'Halüsinasyonu azaltan belgeye dayalı LLM yanıt üretimi'
        ]
      },
      en: {
        title: 'PDF RAG Assistant',
        summary:
          'AI document assistant that chunks and vector-indexes PDF files to answer natural-language questions grounded in source text.',
        highlights: [
          'Automated PDF text extraction and semantic chunking pipeline',
          'Vector similarity retrieval to surface the most relevant context',
          'Grounded LLM answer generation minimizing hallucinations'
        ]
      }
    },
    blender: {
      categoryKey: 'projects.cat3d',
      tags: ['Blender', 'Low-Poly', 'UV Unwrapping', 'Procedural Shaders'],
      githubUrl: null,
      images: [
        {
          src: 'assets/projects/bicak.png',
          captionTr: 'Şam Çeliği Bıçak — Blender Cycles Render',
          captionEn: 'Damascus Steel Knife — Blender Cycles Render'
        },
        {
          src: 'assets/projects/civili-baseball-sopasi.png',
          captionTr: 'Çivili Beyzbol Sopası — Blender Cycles Render',
          captionEn: 'Spiked Baseball Bat — Blender Cycles Render'
        }
      ],
      tr: {
        title: 'Blender 3D Oyun Varlıkları',
        summary:
          'Oyun motorları ve özel sunucular için performans ve görsel kalite dengesini gözeten low-poly 3D model ve materyal koleksiyonu.',
        highlights: [
          'Temiz topoloji ve düşük poligon bütçesi ile oyun motoru optimizasyonu',
          'Şam çeliği bıçak, çivili beyzbol sopası ve özel ekipman modelleri',
          'Dikişsiz UV açılımı ve manuel Blender Shader Node kurulumları'
        ]
      },
      en: {
        title: 'Blender 3D Low-Poly Game Assets',
        summary:
          'Game-ready low-poly 3D models and procedural materials crafted for real-time engines and custom game servers.',
        highlights: [
          'Clean topology and strict polygon budgets for game engine performance',
          'Damascus steel knife, spiked baseball bat, and custom prop gear',
          'Clean UV unwrapping and manual Blender Shader Node workflows'
        ]
      }
    },
    mssql: {
      categoryKey: 'projects.catSoftware',
      tags: ['MS SQL Server 2019', 'T-SQL', 'ER Modeling', 'Normalization'],
      githubUrl: 'https://github.com/BerkayAkbulut480/Elektronik-Robotik-Uretim-Veritabani',
      images: [
        {
          src: 'assets/projects/er-diyagrami.png',
          captionTr: 'İlişkisel Veritabanı ER Diyagramı',
          captionEn: 'Relational Database ER Diagram'
        }
      ],
      tr: {
        title: 'Elektronik & Robotik Üretim Veritabanı (MS SQL)',
        summary:
          'Bir elektronik ve robotik üretim tesisinin tüm tedarik, montaj ve kalite kontrol iş akışını modelleyen kurumsal ilişkisel veritabanı.',
        highlights: [
          'Normalleştirilmiş ilişkisel şema ve kapsamlı ER diyagramı',
          'MS SQL Server 2019 üzerinde birincil/yabancı anahtar ve kısıtlamalar',
          'Bileşen stoğu, üretim emirleri ve sevkiyat sorgulama altyapısı'
        ]
      },
      en: {
        title: 'Manufacturing Relational Database (MS SQL)',
        summary:
          'Enterprise relational database modeling supply, assembly, and quality-control workflows for electronics and robotics manufacturing.',
        highlights: [
          'Normalized relational schema and comprehensive ER diagram',
          'Implemented on MS SQL Server 2019 with referential integrity constraints',
          'Structured tracking for components, production orders, and shipments'
        ]
      }
    },
    mobilenet: {
      categoryKey: 'projects.catSoftware',
      tags: ['Python', 'MobileNetV2', 'ResNet50V2', 'Scikit-learn', 'Google Colab'],
      githubUrl: 'https://github.com/BerkayAkbulut480/MobileNetV2-ResNet50V2-Arac-Siniflandirma',
      images: [
        {
          src: 'assets/projects/Figur1_Egitim_Grafikleri.png',
          captionTr: 'Model Eğitim Grafikleri (Doğruluk & Kayıp)',
          captionEn: 'Model Training Curves (Accuracy & Loss)'
        },
        {
          src: 'assets/projects/Figur2_ROC_Egrisi.png',
          captionTr: 'ROC Eğrisi & Sınıflandırma Performansı',
          captionEn: 'ROC Curve & Classification Performance'
        }
      ],
      tr: {
        title: 'Hibrit Görüntü Sınıflandırma (MobileNetV2)',
        summary:
          'Modifiye ve fabrika çıkışlı (stok) otomobilleri sınıflandırmak için transfer öğrenme temelli derin öğrenme hattı.',
        highlights: [
          'Google Colab GPU ortamında MobileNetV2 tabanlı model eğitimi',
          'Veri artırma (augmentation) ve hibrit özellik sınıflandırma değerlendirmesi',
          'Scikit-learn metrikleri ile doğruluk ve karmaşıklık matrisi analizi'
        ]
      },
      en: {
        title: 'Hybrid Image Classification (MobileNetV2)',
        summary:
          'Transfer-learning computer vision pipeline trained to distinguish modified cars from stock vehicles.',
        highlights: [
          'MobileNetV2 backbone fine-tuned on Google Colab GPU',
          'Data augmentation and hybrid feature classification workflow',
          'Evaluated with Scikit-learn accuracy and confusion-matrix metrics'
        ]
      }
    },
    bahce: {
      categoryKey: 'projects.catSoftware',
      tags: ['C# / .NET', 'Windows Forms', 'MS SQL Server', 'T-SQL'],
      githubUrl: 'https://github.com/BerkayAkbulut480/BahceIsleriOtomasyon',
      images: [],
      tr: {
        title: 'Bahçe İşleri Otomasyon Sistemi',
        summary:
          'Bahçe malzemeleri ve peyzaj işletmeleri için C# Windows Forms ve MS SQL Server tabanlı uçtan uca masaüstü yönetim otomasyonu.',
        highlights: [
          'Anlık özet istatistikler sunan Dashboard kontrol paneli',
          'Ürün, kategori, müşteri, çalışan, satıcı ve nakliyeci CRUD modülleri',
          'Yeni sipariş oluşturma ve sipariş durum takibi iş akışı',
          'Tek tıkla kurulum sağlayan BahceIsleriDB_Kurulum.sql veritabanı şeması'
        ]
      },
      en: {
        title: 'Garden Supplies Automation System',
        summary:
          'End-to-end C# Windows Forms and MS SQL Server desktop management suite built for garden supply operations.',
        highlights: [
          'Live KPI Dashboard control panel for quick operational overview',
          'Full CRUD modules for products, categories, customers, employees, suppliers, and shippers',
          'Streamlined new-order creation and order tracking workflow',
          'Ready-to-deploy MS SQL Server schema script (BahceIsleriDB_Kurulum.sql)'
        ]
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. STATE & DOM REFERENCES
  ------------------------------------------------------------------------ */
  let currentLang = 'tr';
  let currentSlide = 0;
  let slideTimer = null;
  let isHeroDismissed = false;
  let activeModalProject = null;
  let toastTimeout = null;

  const body = document.body;
  const hero = document.getElementById('hero');
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  const heroLocationLabel = document.getElementById('heroLocationLabel');
  const enterPortfolioBtn = document.getElementById('enterPortfolioBtn');
  const returnHeroBtn = document.getElementById('returnHeroBtn');
  const backToHeroFooter = document.getElementById('backToHeroFooter');
  const navbar = document.getElementById('navbar');
  const portfolioMain = document.getElementById('portfolioMain');
  const langToggles = Array.from(document.querySelectorAll('[data-lang-toggle]'));
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = Array.from(document.querySelectorAll('.nav-link'));
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');

  // Modal elements
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalGallery = document.getElementById('modalGallery');
  const modalMainImage = document.getElementById('modalMainImage');
  const modalImageCaption = document.getElementById('modalImageCaption');
  const modalThumbs = document.getElementById('modalThumbs');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalFooter = document.getElementById('modalFooter');
  const modalGithubLink = document.getElementById('modalGithubLink');

  /* ------------------------------------------------------------------------
     3. LANGUAGE SWITCHING (Instant, No Reload)
  ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    // Update all static text nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Sync all TR/EN toggle sliders (Hero + Navbar)
    langToggles.forEach((toggle) => {
      toggle.setAttribute('data-lang', lang);
      toggle.setAttribute('aria-pressed', String(lang === 'en'));
      toggle.querySelectorAll('.lang-option').forEach((opt) => {
        opt.classList.toggle('is-selected', opt.getAttribute('data-lang-label') === lang);
      });
    });

    // Update current hero landscape caption
    updateSlideLocationLabel();

    // Re-render modal if currently open
    if (activeModalProject && !projectModal.hidden) {
      renderModalContent(activeModalProject);
    }
  }

  langToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const nextLang = currentLang === 'tr' ? 'en' : 'tr';
      applyLanguage(nextLang);
    });
  });

  /* ------------------------------------------------------------------------
     4. HERO NATURE SLIDESHOW
  ------------------------------------------------------------------------ */
  function updateSlideLocationLabel() {
    const activeSlideEl = slides[currentSlide];
    if (!activeSlideEl || !heroLocationLabel) return;
    const attr = currentLang === 'tr' ? 'data-location-tr' : 'data-location-en';
    heroLocationLabel.textContent = activeSlideEl.getAttribute(attr) || '';
  }

  function goToSlide(index) {
    slides[currentSlide].classList.remove('is-active');
    dots[currentSlide].classList.remove('is-active');

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('is-active');
    dots[currentSlide].classList.add('is-active');
    updateSlideLocationLabel();
  }

  function startSlideshow() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      if (!isHeroDismissed) {
        goToSlide(currentSlide + 1);
      }
    }, 6000);
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-slide'));
      goToSlide(idx);
      startSlideshow();
    });
  });

  /* ------------------------------------------------------------------------
     5. PRESENTATION SLIDE-UP TRANSITION (Hero -> Portfolio)
  ------------------------------------------------------------------------ */
  function enterPortfolio() {
    if (isHeroDismissed) return;
    isHeroDismissed = true;

    hero.classList.add('is-dismissed');
    body.classList.remove('hero-active');
    window.scrollTo({ top: 0, behavior: 'auto' });

    // Show sticky navbar smoothly as curtain lifts
    setTimeout(() => {
      navbar.classList.add('is-visible');
      revealVisibleElements();
    }, 320);
  }

  function returnToHero() {
    if (!isHeroDismissed) return;
    isHeroDismissed = false;

    closeMobileMenu();
    navbar.classList.remove('is-visible');
    hero.classList.remove('is-dismissed');
    body.classList.add('hero-active');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  enterPortfolioBtn.addEventListener('click', enterPortfolio);
  returnHeroBtn.addEventListener('click', returnToHero);
  backToHeroFooter.addEventListener('click', returnToHero);

  // Also allow natural scroll-down / swipe-up / ArrowDown while on the Hero
  let touchStartY = 0;

  hero.addEventListener(
    'wheel',
    (e) => {
      if (!isHeroDismissed && e.deltaY > 30) {
        enterPortfolio();
      }
    },
    { passive: true }
  );

  hero.addEventListener(
    'touchstart',
    (e) => {
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  hero.addEventListener(
    'touchend',
    (e) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (!isHeroDismissed && deltaY > 55) {
        enterPortfolio();
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (!isHeroDismissed && (e.key === 'ArrowDown' || e.key === 'PageDown')) {
      e.preventDefault();
      enterPortfolio();
    }
    if (e.key === 'Escape' && !projectModal.hidden) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     6. MOBILE NAVIGATION & ACTIVE SECTION TRACKING
  ------------------------------------------------------------------------ */
  function closeMobileMenu() {
    navLinks.classList.remove('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Highlight active section in navbar on scroll
  const sections = Array.from(document.querySelectorAll('main .section[id]'));
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinkItems.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  /* ------------------------------------------------------------------------
     7. PROJECT CATEGORY FILTERING
  ------------------------------------------------------------------------ */
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const matches = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !matches);
        if (matches) {
          card.classList.add('is-revealed');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. PROJECT DETAILS MODAL (Gallery + Conditional GitHub CTA)
  ------------------------------------------------------------------------ */
  function syncCardGithubLinks() {
    document.querySelectorAll('[data-project-github]').forEach((link) => {
      const id = link.getAttribute('data-project-github');
      const project = PROJECT_DETAILS[id];
      if (project && project.githubUrl) {
        link.href = project.githubUrl;
        link.hidden = false;
      } else {
        link.removeAttribute('href');
        link.hidden = true;
      }
    });
  }

  function setModalGalleryImage(images, index) {
    const item = images[index];
    if (!item) return;
    const caption = currentLang === 'tr' ? item.captionTr : item.captionEn;
    modalMainImage.src = item.src;
    modalMainImage.alt = caption || '';
    modalImageCaption.textContent = caption || '';
    modalImageCaption.hidden = !caption;

    modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === index);
    });
  }

  function renderModalContent(projectId) {
    const project = PROJECT_DETAILS[projectId];
    if (!project) return;

    const localized = project[currentLang];
    modalCategory.textContent = TRANSLATIONS[currentLang][project.categoryKey] || '';
    modalTitle.textContent = localized.title;
    modalSummary.textContent = localized.summary;

    // Render image preview / gallery if available
    const images = project.images || [];
    if (images.length > 0) {
      modalGallery.hidden = false;
      modalThumbs.innerHTML = '';

      if (images.length > 1) {
        modalThumbs.hidden = false;
        images.forEach((img, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'modal-thumb-btn';
          btn.setAttribute('aria-label', currentLang === 'tr' ? img.captionTr : img.captionEn);
          const thumbImg = document.createElement('img');
          thumbImg.src = img.src;
          thumbImg.alt = '';
          btn.appendChild(thumbImg);
          btn.addEventListener('click', () => setModalGalleryImage(images, idx));
          modalThumbs.appendChild(btn);
        });
      } else {
        modalThumbs.hidden = true;
      }
      setModalGalleryImage(images, 0);
    } else {
      modalGallery.hidden = true;
      modalMainImage.removeAttribute('src');
      modalThumbs.innerHTML = '';
    }

    modalHighlights.innerHTML = '';
    localized.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    // Conditional GitHub CTA button
    if (project.githubUrl) {
      modalGithubLink.href = project.githubUrl;
      modalFooter.hidden = false;
    } else {
      modalGithubLink.removeAttribute('href');
      modalFooter.hidden = true;
    }
  }

  function openModal(projectId) {
    activeModalProject = projectId;
    renderModalContent(projectId);
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    projectModal.hidden = true;
    activeModalProject = null;
    if (isHeroDismissed) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-open-modal'));
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     9. COPY EMAIL TO CLIPBOARD + TOAST
  ------------------------------------------------------------------------ */
  function showToast(message) {
    toastText.textContent = message;
    toast.classList.add('is-shown');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('is-shown');
    }, 2600);
  }

  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email');
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast(TRANSLATIONS[currentLang]['toast.copied']);
    } catch {
      showToast(email);
    }
  });

  /* ------------------------------------------------------------------------
     10. INTERSECTION OBSERVER SCROLL REVEAL
  ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && isHeroDismissed) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  function revealVisibleElements() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.95) {
        el.classList.add('is-revealed');
        revealObserver.unobserve(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. INITIALIZE
  ------------------------------------------------------------------------ */
  syncCardGithubLinks();
  applyLanguage('tr');
  startSlideshow();
})();
