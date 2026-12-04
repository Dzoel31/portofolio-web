document.addEventListener('DOMContentLoaded', function () {
    // 1. Dictionary Translasi (Bahasa Indonesia & English)
    const translations = {
        id: {
            nav_home: "Beranda",
            nav_project: "Project",
            nav_sertifikat: "Sertifikat",
            nav_profile: "Tentang Saya",
            hero_badge: "AI & Backend Engineer",
            hero_greeting: "Halo, saya <br><span>Dzulfikri Adjmal</span>",
            hero_lead: "Lulusan Informatika yang membangun sistem AI dan backend. Pernah menjadi Data Science intern di Kementerian Keuangan RI.",
            btn_projects: "Lihat proyek",
            btn_cv: "Lihat CV",
            btn_contact: "Kontak & profil",
            metric_gpa_label: "IPK UPNVJ (GPA)",
            metric_projects_label: "Proyek AI & Software",
            metric_certs_label: "Sertifikasi Resmi",
            project_title: "Project Unggulan",
            project_subtitle: "Proyek pilihan AI, backend, dan sistem data.",
            filter_all: "Semua Proyek",
            filter_ai: "AI & LLM / MCP",
            filter_devops: "MLOps & DevOps",
            filter_iot: "IoT",
            filter_web: "Web & Backend",
            detail_project: 'Detail Project <i class="fa-solid fa-arrow-right"></i>',
            cert_title: "Sertifikasi Profesional (Dicoding)",
            cert_subtitle: "Koleksi sertifikat kelulusan resmi di bidang Generative AI, Machine Learning, Deep Learning, MLOps, DevOps, & Cloud Computing.",
            profile_title: "Tentang Saya",
            profile_subtitle: "Latar belakang pendidikan, statistik, dan kontak profesional.",
            bio_heading: "Biodata & Pendidikan",
            bio_univ_label: "Universitas",
            bio_major_label: "Program Studi",
            bio_major_val: "Lulusan S1 Informatika",
            bio_gpa_label: "IPK / GPA",
            bio_exp_label: "Pengalaman",
            bio_exp_val: "Ex-Data Science Intern @ Kementerian Keuangan RI",
            skills_heading: "Keahlian Utama (Technical Skills)",
            
            // Descriptions
            desc_pdf: "Pipeline ekstraksi teks dokumen PDF dan transkripsi audio berbasis Python untuk memperkaya knowledge base chatbot KMS Chat di Kementerian Keuangan Learning Center.",
            desc_hydro_backend: "Untuk memantau kondisi hidroponik, saya mengerjakan backend FastAPI yang menerima data sensor, memvalidasi input, dan menyimpan data deret waktu di PostgreSQL/TimescaleDB.",
            desc_hydro_mcp: "Server Model Context Protocol (MCP) untuk sistem hidroponik pintar. Memungkinkan LLM Agent memanggil tool otomatis untuk memantau data sensor.",
            desc_nexo: "Prototipe asisten AI Discord untuk komunitas. Saya mengembangkan orkestrasi agent dan integrasi MCP; notifikasi GitHub digunakan oleh komunitas.",
            desc_rag: "Untuk membantu pencarian jawaban dalam dokumen hukum, saya membangun submission RAG yang menggabungkan retrieval dan model bahasa yang di-fine-tune. Evaluasi dan pengembangan lanjutan masih direncanakan.",
            desc_mlops: "Arsitektur pipeline machine learning menggunakan TensorFlow Extended (TFX) dan Apache Beam (Data Ingestion, Validation, Transformation, serta model serving dengan Railway).",
            desc_constructify: "Proyek UAS mata kuliah Pemrograman Web: platform e-commerce pengadaan bahan bangunan dengan katalog produk dan manajemen pemesanan.",
            more_certificates: "Lihat sertifikat lainnya",
        },
        en: {
            nav_home: "Home",
            nav_project: "Projects",
            nav_sertifikat: "Certificates",
            nav_profile: "About Me",
            hero_badge: "AI & Backend Engineer",
            hero_greeting: "Hi, I'm <br><span>Dzulfikri Adjmal</span>",
            hero_lead: "Informatics graduate building AI and backend systems. Previously a Data Science intern at Indonesia’s Ministry of Finance.",
            btn_projects: "View projects",
            btn_cv: "View CV",
            btn_contact: "Contact & profile",
            metric_gpa_label: "UPNVJ GPA",
            metric_projects_label: "AI & Software Projects",
            metric_certs_label: "Verified Certifications",
            project_title: "Featured Projects",
            project_subtitle: "Selected work across AI, backend, and data systems.",
            filter_all: "All Projects",
            filter_ai: "AI & LLM / MCP",
            filter_devops: "MLOps & DevOps",
            filter_iot: "IoT",
            filter_web: "Web & Backend",
            detail_project: 'View Project <i class="fa-solid fa-arrow-right"></i>',
            cert_title: "Professional Certifications (Dicoding)",
            cert_subtitle: "Official completion certificates in Generative AI, Machine Learning, Deep Learning, MLOps, DevOps, & Cloud Computing.",
            profile_title: "About Me",
            profile_subtitle: "Educational background, statistics, and professional contact info.",
            bio_heading: "Bio & Education",
            bio_univ_label: "University",
            bio_major_label: "Major",
            bio_major_val: "Informatics graduate",
            bio_gpa_label: "GPA",
            bio_exp_label: "Experience",
            bio_exp_val: "Ex-Data Science Intern @ Ministry of Finance RI",
            skills_heading: "Technical Skills",
            
            // Descriptions
            desc_pdf: "Python-based text extraction pipeline and automatic audio transcription to enrich the knowledge base for the KMS Chat chatbot at the Ministry of Finance Learning Center.",
            desc_hydro_backend: "To monitor hydroponic conditions, I worked on a FastAPI backend that receives sensor data, validates input, and stores time-series data in PostgreSQL/TimescaleDB.",
            desc_hydro_mcp: "Model Context Protocol (MCP) server for smart hydroponics. Enables LLM Agents to dynamically invoke tools to monitor sensor data.",
            desc_nexo: "A Discord AI assistant prototype for a community. I worked on agent orchestration and MCP integration; GitHub notifications are in use.",
            desc_rag: "To help find answers in legal documents, I built a RAG submission combining retrieval with a fine-tuned language model. Evaluation and further improvements are planned.",
            desc_mlops: "End-to-end machine learning pipeline architecture using TensorFlow Extended (TFX) and Apache Beam (Data Ingestion, Validation, Transformation, and model serving with Railway).",
            desc_constructify: "Web Programming Course Final Project: an e-commerce platform for building materials procurement with product catalogs and order management.",
            more_certificates: "View more certificates",
        }
    };

    // 2. Language Switcher Logic
    let currentLang = 'en';
    try {
        const saved = localStorage.getItem('pref-lang');
        if (saved === 'id' || saved === 'en') currentLang = saved;
    } catch (_) { /* The page remains interactive when storage is unavailable. */ }

    function setLanguage(lang) {
        currentLang = lang;
        try { localStorage.setItem('pref-lang', lang); } catch (_) {}
        document.documentElement.lang = lang;
        document.querySelector('meta[name=description]').content = lang === 'id'
            ? 'Lulusan Informatika dan AI & Backend Engineer. Pernah menjadi Data Science intern di Kementerian Keuangan RI. Jelajahi proyek AI dan backend saya.'
            : 'Informatics graduate and AI & Backend Engineer. Former Data Science intern at Indonesia’s Ministry of Finance. Explore my AI and backend projects.';

        const langIdSpan = document.getElementById('lang-id');
        const langEnSpan = document.getElementById('lang-en');

        if (langIdSpan && langEnSpan) {
            if (lang === 'id') {
                langIdSpan.classList.add('active-lang');
                langEnSpan.classList.remove('active-lang');
            } else {
                langEnSpan.classList.add('active-lang');
                langIdSpan.classList.remove('active-lang');
            }
        }

        document.getElementById('lang-toggle').setAttribute('aria-label', lang === 'en' ? 'Switch language to Indonesian' : 'Switch language to English');

        // Translate all elements with data-i18n
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
    }

    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', function () {
            const newLang = currentLang === 'id' ? 'en' : 'id';
            setLanguage(newLang);
        });
    }

    // Initialize Language
    setLanguage(currentLang);

    // 3. Navbar Scroll Effect & Active Section Highlight
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('nav.nav-list ul li a');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navList = document.getElementById('nav-list');

    if (mobileMenuBtn && navList) {
        mobileMenuBtn.addEventListener('click', function () {
            navList.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', String(navList.classList.contains('active')));

        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');

            });
        });
    }

    // 5. Interactive Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
        btn.addEventListener('click', function () {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === this)));
            projectCards.forEach(card => {
                const categories = (card.getAttribute('data-category') || '').split(/\s+/);
                card.hidden = filterValue !== 'all' && !categories.includes(filterValue);
            });
        });
    });

    // 6. Dynamic Copyright Year
    const copyrightElement = document.querySelector('.copyright');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.innerHTML = `&copy; ${currentYear} Dzulfikri Adjmal. All Rights Reserved.`;
    }
});
