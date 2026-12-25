(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('sidebar');
  const sideLinks = document.querySelectorAll('.side-link');

  /* ========================================================================
     Theme Toggle (Desktop + Mobile)
     ======================================================================== */
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  const toggleTheme = () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  };

  themeToggle?.addEventListener('click', toggleTheme);
  themeToggleMobile?.addEventListener('click', toggleTheme);

  /* ========================================================================
     Mobile Sidebar Drawer
     ======================================================================== */
  const setMenuOpen = (open) => {
    sidebar?.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    mobileMenuBtn?.setAttribute('aria-expanded', String(open));
  };

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = !sidebar?.classList.contains('open');
    setMenuOpen(isOpen);
  });

  sideLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener('click', (e) => {
    if (!sidebar?.classList.contains('open')) return;
    if (sidebar.contains(e.target) || mobileMenuBtn?.contains(e.target)) return;
    setMenuOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar?.classList.contains('open')) {
      setMenuOpen(false);
    }
  });

  /* ========================================================================
     Active Sidebar Section Tracking
     ======================================================================== */
  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        sideLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );

  sections.forEach((section) => observer.observe(section));

  /* ========================================================================
     Hero Code Card Tabs
     ======================================================================== */
  const codeTabs = document.querySelectorAll('.code-tab');
  const codePanels = document.querySelectorAll('.code-panel');

  codeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = `tab-${tab.dataset.tab}`;

      codeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      codePanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });

  /* ========================================================================
     Project Architecture Inspector (Master-Detail + Filter)
     ======================================================================== */
  const projects = {
    statementforge: {
      badge: 'FinTech & Desktop AI',
      title: 'StatementForge — Automated Bank Statement Parser and Accounting Hub',
      summary:
        'Cross-platform desktop application built with Python and PyQt6 that automates the extraction, verification, and conversion of bank statements from 15+ Indian banks into standardized Excel, AI financial, GST, and Tally ERP reports.',
      points: [
        'Processes digital and scanned PDFs from 15+ banks using pdfplumber, Tesseract OCR, and OpenCV preprocessing.',
        'AI-based bank format detection, duplicate transaction finder, and automated AI financial & GST reconciliation reports.',
        'Generates standardized multi-sheet Excel (.xlsx), Tally ERP/Prime exports, and automated email report dispatches.',
        'Secure bcrypt authentication, MongoDB Atlas (pymongo) cloud history tracking, and standalone Windows .exe release.'
      ],
      tech: ['Python', 'PyQt6', 'Tesseract OCR', 'OpenCV', 'pdfplumber', 'openpyxl', 'MongoDB Atlas', 'Matplotlib'],
      repo: 'https://github.com/Shruti-Diwani-1105/StatementForge'
    },
    smarthotel: {
      badge: 'Full-Stack Desktop & Mobile',
      title: 'Smart Hotel System — Hotel & Restaurant Management Suite',
      summary:
        'Local-Wi-Fi-first hospitality operating system unifying Windows desktop terminals (PySide6 + Qt WebEngine) and Android staff handhelds (React Native + Expo) over an authoritative FastAPI + WebSocket backend.',
      points: [
        'Windows desktop terminal for Admin, Receptionist, and Cashier operations with standalone .exe installer.',
        'Android handheld app (React Native, Expo, TypeScript) for Waiter order intake and Chef live Kitchen Display System.',
        'FastAPI REST + WebSocket backend with SQLAlchemy 2.0, PostgreSQL/SQLite, JWT RBAC, and integer paise GST billing.',
        'Offline-resilient SQLite outbox queue with idempotent sync during Wi-Fi dropouts and automated pytest test suite.'
      ],
      tech: ['Python', 'FastAPI', 'PySide6', 'React Native', 'Expo', 'TypeScript', 'SQLAlchemy', 'PostgreSQL', 'WebSockets'],
      repo: 'https://github.com/Shruti-Diwani-1105/Smart-Hotel-System'
    },
    studyai: {
      badge: 'AI & Full-Stack EdTech',
      title: 'StudyAI — Smart Learning Assistant',
      summary:
        'AI-powered full-stack learning platform that transforms PDFs, Word documents, and text notes into structured summaries, interactive quizzes, flashcards, and conversational AI tutoring sessions.',
      points: [
        'Parses PDF, DOCX, and office documents (pdf-parse, mammoth, officeparser) to generate exam-ready AI summaries with PDF export (jsPDF), adaptive quizzes, and active-recall flashcards.',
        'Conversational AI tutor (Google Gemini API) with voice-assisted study (speech recognition & synthesis) and subject-based revision planning.',
        'Progress analytics with Chart.js, gamified XP, daily streaks, badges, and Student–Teacher connection workflows.',
        'Full-stack React 19 + Vite + Tailwind CSS frontend and Node.js/Express + MongoDB backend with Email + OTP, Google OAuth 2.0, JWT RBAC, and API hardening.'
      ],
      tech: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API', 'Chart.js'],
      repo: 'https://github.com/Shruti-Diwani-1105/StudyAI-Smart-Learning-Assistant'
    },
    smartcart: {
      badge: 'Full-Stack Mobile E-Commerce',
      title: 'Smart Cart — Shruti Enterprise (E-Commerce Mobile Website)',
      summary:
        'Full-stack mobile e-commerce web application built with React 19 (Vite), Node.js (Express), and MongoDB Atlas, featuring a customer storefront and a complete admin management panel.',
      points: [
        'Storefront with hero slider, latest products, shop page with brand filters & search, product details, and shopping cart.',
        'Checkout & orders supporting Cash On Delivery checkout, order history, payment confirmation, and customer account management.',
        'Admin panel with dashboard analytics, sales reports, and full CRUD management for products, categories, manufacturers, coupons, slides, info boxes, terms, customers, orders, payments, and admin users.',
        'Express.js REST API with JWT authentication, Bcrypt password hashing, Multer file uploads, and MongoDB Atlas persistence with initial data seeding.'
      ],
      tech: ['React 19', 'Vite', 'React Router', 'Lucide Icons', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'Bcrypt', 'Multer'],
      repo: 'https://github.com/Shruti-Diwani-1105/Ecommerce-mobile-website'
    },
    statementparser: {
      badge: 'Offline Desktop / FinTech',
      title: 'StatementParser — Bank Statement PDF to Excel Converter',
      summary:
        '100% offline cross-platform desktop & CLI application (Windows & macOS) that converts digital, scanned, and hybrid bank statement PDFs into clean, accounting-ready Excel (.xlsx) files.',
      points: [
        'Processes digital, scanned, and hybrid PDFs locally using PyMuPDF, pdfplumber, OpenCV preprocessing (denoising, CLAHE contrast, Hough deskewing, thresholding), and Tesseract OCR.',
        'Automatic multi-signal bank detection across 11+ Indian banks (HDFC, SBI, PNB, ICICI, Axis, BoB, AU, Kotak, IDFC FIRST, Union, Canara) plus Generic fallback.',
        'Multiline narration joining preserving UPI IDs, UTRs, and reference numbers, paired with running balance math, duplicate, date, and OCR confidence validation for inline editing.',
        'Accounting-ready Excel export via OpenPyXL with bank-specific & Universal templates, frozen headers, auto-filters, SUM totals, Summary sheets, and SQLite conversion history.'
      ],
      tech: ['Python 3.11+', 'PyWebView', 'PyMuPDF', 'pdfplumber', 'OpenCV', 'Tesseract OCR', 'Pandas', 'OpenPyXL', 'SQLite'],
      repo: 'https://github.com/Shruti-Diwani-1105/StatementParser'
    }
  };

  const inspectorItems = document.querySelectorAll('.inspector-item');
  const detailBadge = document.getElementById('detail-badge');
  const detailRepo = document.getElementById('detail-repo');
  const detailTitle = document.getElementById('detail-title');
  const detailSummary = document.getElementById('detail-summary');
  const detailPoints = document.getElementById('detail-points');
  const detailTech = document.getElementById('detail-tech');

  const renderProjectDetail = (key) => {
    const data = projects[key];
    if (!data) return;

    inspectorItems.forEach((item) => {
      const active = item.dataset.project === key;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });

    if (detailBadge) detailBadge.textContent = data.badge;
    if (detailRepo) detailRepo.href = data.repo;
    if (detailTitle) detailTitle.textContent = data.title;
    if (detailSummary) detailSummary.textContent = data.summary;

    if (detailPoints) {
      detailPoints.innerHTML = '';
      data.points.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        detailPoints.appendChild(li);
      });
    }

    if (detailTech) {
      detailTech.innerHTML = '';
      data.tech.forEach((tech) => {
        const span = document.createElement('span');
        span.textContent = tech;
        detailTech.appendChild(span);
      });
    }
  };

  inspectorItems.forEach((item) => {
    item.addEventListener('click', () => {
      const key = item.dataset.project;
      if (key) renderProjectDetail(key);
    });
  });

  /* ========================================================================
     Copy Email, Sidebar Quick Copy & Contact Form
     ======================================================================== */
  document.querySelectorAll('.copy-mini-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1800);
      } catch {
        btn.textContent = 'Copy';
      }
    });
  });

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');

  copyEmailBtn?.addEventListener('click', async () => {
    const email = emailText?.textContent?.trim() || 'diwanishruti05@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    } catch {
      copyEmailBtn.textContent = 'Select & Copy';
    }
  });

  const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/diwanishruti05@gmail.com';
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const subject = document.getElementById('subject')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = 'Please fill out your name, email, subject, and message.';
      formStatus.className = 'form-status error';
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status error';
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    formStatus.textContent = 'Sending...';
    formStatus.className = 'form-status';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: `Portfolio Message: ${subject}`,
          _replyto: email,
          _template: 'table'
        })
      });

      const result = await response.json().catch(() => ({}));
      const ok = response.ok && (result.success === true || result.success === 'true');
      if (!ok) {
        throw new Error(result.message || 'Request failed');
      }

      formStatus.textContent = `Thanks, ${name}! Your message has been sent to Shruti.`;
      formStatus.className = 'form-status success';
      contactForm.reset();
    } catch (err) {
      formStatus.textContent =
        err?.name === 'AbortError'
          ? 'Request timed out. Please try again or email diwanishruti05@gmail.com directly.'
          : `Could not send message (${err?.message || 'network error'}).`;
      formStatus.className = 'form-status error';
    } finally {
      clearTimeout(timeoutId);
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  /* ========================================================================
     Footer Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
