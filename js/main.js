import { initPortfolio3D } from './portfolio-3d.js';

export function initLegacyPortfolio() {
  initPortfolio3D();
  initTheme();
  initScrollProgress();
  initMobileMenu();
  initHeroMotion();
  initBackToTop();
  initMagneticButtons();
  initSectionTransitions();
  loadPortfolioData();
  initContactForm();
}
 /* Portfolio Dynamic Engine
 * Fetches resume.json, dynamically builds DOM, manages themes & micro-interactions.
 */
// Fallback data in case the page is opened directly via file:// protocol where fetch is restricted by browser CORS
const FALLBACK_RESUME = {
  "basics": {
    "name": "Ibadullah",
    "shortName": "IBA",
    "label": "Dedicated Student at GU Tech",
    "headline": "I study full-time and am focused on becoming a complete solution architect.",
    "summary": "Computer Science student based in Karachi, Pakistan, currently pursuing a BSCS at GU Tech. Passionate about core programming logic, OOP, and building scalable software solutions. A dedicated team player and recognized leader with a strong foundation in C, C++, and Python.",
    "location": {
      "country": "Pakistan",
      "countryCode": "PK",
      "region": "Karachi"
    },
    "email": "ibadullahibad27@gmail.com",
    "availability": "Currently at GU Tech since April 2026",
    "profiles": [
      {
        "network": "LinkedIn",
        "username": "ibadullah",
        "url": "https://www.linkedin.com/in/ibadullah-",
        "icon": "fa-brands fa-linkedin-in"
      },
      {
        "network": "GitHub",
        "username": "ibadullah",
        "url": "https://github.com/",
        "icon": "fa-brands fa-github"
      }
    ]
  },
  "about": {
    "intro": [
      "My background in Computer Science spans from Matric (C) to Intermediate (C++), complemented by independent learning in Python.",
      "I am deeply interested in architectural design and clean code principles."
    ],
    "strengths": [
      "Core programming logic",
      "Object-Oriented Programming (OOP)",
      "Leadership & Responsibility",
      "Quick Learner"
    ]
  },
  "skills": [
    {
      "category": "Programming Languages",
      "items": ["C", "C++", "Python", "JavaScript"]
    },
    {
      "category": "Core Concepts",
      "items": ["OOP", "Data Structures", "Algorithms", "Database Systems"]
    },
    {
      "category": "Soft Skills",
      "items": ["Leadership", "Team Collaboration", "Problem Solving"]
    }
  ],
  "work": [
    {
      "company": "GU Tech",
      "position": "BSCS Student / Tech Lead (Academic Projects)",
      "website": "https://gutech.edu.pk",
      "startDate": "2026-01",
      "endDate": "Present",
      "summary": "Leading academic group projects and applying software engineering principles.",
      "highlights": [
        "Lead academic group projects, planning tasks, coordinating teammates and applying software engineering principles.",
        "Collaborated on system design for local community projects such as WayMed for Civil Hospital Karachi.",
        "Practice data structures and algorithms problems on LeetCode."
      ],
      "links": [
        {
          "label": "LeetCode Profile",
          "url": "https://leetcode.com/u/Ibadullah27/",
          "icon": "fa-solid fa-code"
        }
      ]
    },
    {
      "company": "Freelance",
      "position": "Junior Developer",
      "website": "https://www.upwork.com/freelancers/~01f310079d1037c276",
      "startDate": "2024-07",
      "endDate": "2025-12",
      "summary": "Remote freelance work on Python automation and landing pages for local business clients.",
      "highlights": [
        "Developed automated data entry tools in Python to reduce manual work for clients.",
        "Designed responsive landing pages and layouts for local business clients."
      ],
      "links": [
        {
          "label": "Upwork Profile",
          "url": "https://www.upwork.com/freelancers/~01f310079d1037c276",
          "icon": "fa-brands fa-upwork"
        }
      ]
    }
  ],
  "projects": [
    {
      "name": "GuDesk – Classroom Management System",
      "description": "Full-stack web app for one institution with separate admin, teacher and student dashboards covering courses, enrollment, assignments, timed quizzes, grading, announcements, classroom chat and complaints. Layered Express REST API on Supabase PostgreSQL with row-level security, so each role only sees its own data. Deployed on Vercel with automatic deploys from GitHub.",
      "highlights": [
        "Layered REST API",
        "Zod, Helmet & Rate Limiting",
        "Row-Level Security",
        "Real-time Chat & Notifications",
        "CSV Account Import"
      ],
      "keywords": [
        "React",
        "Node.js",
        "Express",
        "Supabase",
        "PostgreSQL"
      ],
      "url": "https://gudesk-api.vercel.app/",
      "image": "/projects/gudesk.png",
      "imageAlt": "GuDesk screenshot"
    },
    {
      "name": "Bazzar Hub – Multi-Shop Online Ordering Platform",
      "description": "Online storefront that brings several local shops (barbecue, burgers and groceries) under one easy checkout. Customers browse menus, choose options, pick pickup or delivery and track orders by number, while each shop owner gets a private dashboard to manage menu, prices, orders, coupons, staff and brand colours.",
      "highlights": [
        "Multi-Shop Checkout",
        "Order Tracking",
        "Live Hours, Fees & Offers",
        "Private Owner Dashboards"
      ],
      "keywords": [
        "Next.js",
        "React",
        "Vercel"
      ],
      "url": "https://storefront-phi-ten.vercel.app/",
      "image": "/projects/bazzar-hub.png",
      "imageAlt": "Bazzar Hub logo",
      "imageFit": "contain"
    },
    {
      "name": "WayMed – Patient Guidance Network",
      "description": "Four-person design thinking project helping first-time patients at Civil Hospital Karachi reach the right department. Patients scan a QR code, choose Urdu, Sindhi or English, get a token slip and follow step-by-step directions with turn alerts and an Emergency button. No camera, account or personal data needed.",
      "highlights": [
        "QR Code Entry",
        "Urdu, Sindhi & English",
        "Step-by-Step Directions",
        "6 Interviews, 5 Problem Themes"
      ],
      "keywords": [
        "Web App",
        "Design Thinking"
      ],
      "url": "https://waymed-nvfl.vercel.app",
      "image": "/projects/waymed.png",
      "imageAlt": "WayMed screenshot"
    },
    {
      "name": "MindPulse CS – Student Wellbeing App",
      "description": "Private wellbeing companion for GUTECH CS students, built for a Design Thinking midterm project. Designed for safety: no personal data collected, no faculty or parent dashboards, and no lockouts or public leaderboards.",
      "highlights": [
        "Focus Guard Pomodoro Timer",
        "Anonymous Vent Space",
        "One-Tap Campus Counseling"
      ],
      "keywords": [
        "Web App",
        "Design Thinking"
      ],
      "url": "https://mind-pulse-production.up.railway.app/",
      "image": "/projects/mindpulse.png",
      "imageAlt": "MindPulse CS screenshot"
    }
  ],
  "education": [
    {
      "institution": "GU Tech",
      "area": "Computer Science",
      "studyType": "BSCS",
      "startDate": "2026-01-01",
      "endDate": "2030-12-01"
    },
    {
      "institution": "govt.Dehli college",
      "area": "pre-engneering",
      "studyType": "Intermediate",
      "details": [
        "Object-Oriented Programming",
        "Database Systems"
      ],
      "startDate": "2022-08-01",
      "endDate": "2024-06-01"
    },
    {
      "institution": "usman public school system",
      "area": "Computer Science",
      "studyType": "Matric",
      "startDate": "2022-01-01",
      "endDate": "2023-12-01"
    }
  ],
  "certificates": [
    {
      "name": "IELTS",
      "issuer": "British Council",
      "url": "https://www.britishcouncil.pk/"
    },
    {
      "name": "Continental Chef",
      "issuer": "Pakistan Institute of Tourism & Hotel Management (PITHM)",
      "url": "https://www.pithm.edu.pk/"
    }
  ],
  "languages": [
    {
      "language": "English",
      "fluency": "Fluent"
    },
    {
      "language": "Urdu",
      "fluency": "Native"
    }
  ]
};

/**
 * Loads resume.json data using fetch() with graceful fallback
 */
async function loadPortfolioData() {
  let data = null;
  try {
    const response = await fetch('resume.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    data = await response.json();
    console.log('Successfully fetched resume.json dynamically:', data);
  } catch (err) {
    console.warn('Direct fetch failed (likely file:// protocol or offline). Loading fallback dataset.', err);
    data = FALLBACK_RESUME;
  }

  // Render all dynamic sections
  renderBasics(data.basics);
  renderAbout(data.about, data.basics);
  renderSkills(data.skills);
  renderWork(data.work);
  renderProjects(data.projects);
  initProjectSpotlight();
  renderEducation(data.education);
  renderCertificates(data.certificates);
  renderLanguages(data.languages);
  renderContact(data.basics);

  // Initialize interactive observers after DOM is populated
  initScrollSpy();
  initRevealAnimations();
  initTerminalTyping();
}

/**
 * Render Basics / Hero / Header
 */
function renderBasics(basics) {
  if (!basics) return;

  // Nav brand
  const navShortName = document.getElementById('nav-short-name');
  if (navShortName) navShortName.textContent = basics.shortName || basics.name;
  
  const navBrandFull = document.getElementById('nav-brand-full');
  if (navBrandFull) navBrandFull.textContent = basics.name;

  // Hero Status Pill
  const heroStatusText = document.getElementById('hero-status-text');
  if (heroStatusText && basics.availability) {
    heroStatusText.textContent = basics.availability;
  }

  // Hero Name & Headline
  const heroName = document.getElementById('hero-name');
  if (heroName) heroName.textContent = basics.name;

  const heroHeadline = document.getElementById('hero-headline');
  if (heroHeadline) heroHeadline.textContent = basics.headline;

  const heroSummary = document.getElementById('hero-summary');
  if (heroSummary) heroSummary.textContent = basics.summary;

  // Social Links in Hero & Footer
  const heroSocials = document.getElementById('hero-socials');
  const footerSocials = document.getElementById('footer-socials');
  
  if (heroSocials && basics.profiles) {
    heroSocials.innerHTML = '';
    basics.profiles.forEach(profile => {
      const a = document.createElement('a');
      a.href = profile.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'social-icon-btn';
      a.title = profile.network;
      a.setAttribute('aria-label', profile.network);
      a.innerHTML = `<i class="${profile.icon || 'fa-solid fa-link'}"></i>`;
      heroSocials.appendChild(a);
    });

    // Add email direct icon
    if (basics.email) {
      const emailBtn = document.createElement('a');
      emailBtn.href = `mailto:${basics.email}`;
      emailBtn.className = 'social-icon-btn';
      emailBtn.title = 'Send Email';
      emailBtn.setAttribute('aria-label', 'Email');
      emailBtn.innerHTML = '<i class="fa-solid fa-envelope"></i>';
      heroSocials.appendChild(emailBtn);
    }
  }

  if (footerSocials && basics.profiles) {
    footerSocials.innerHTML = '';
    basics.profiles.forEach(profile => {
      const a = document.createElement('a');
      a.href = profile.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'social-icon-btn';
      a.title = profile.network;
      a.setAttribute('aria-label', profile.network);
      a.innerHTML = `<i class="${profile.icon || 'fa-solid fa-link'}"></i>`;
      footerSocials.appendChild(a);
    });
  }

  // Footer Copyright & Name
  const footerName = document.getElementById('footer-name');
  if (footerName) footerName.textContent = basics.name;

  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.textContent = new Date().getFullYear();
}

/**
 * Render About & Strengths
 */
function renderAbout(about, basics) {
  if (!about) return;

  const aboutIntroContainer = document.getElementById('about-intro-container');
  if (aboutIntroContainer && about.intro) {
    aboutIntroContainer.innerHTML = '';
    about.intro.forEach(text => {
      const p = document.createElement('p');
      p.className = 'about-intro-text';
      p.textContent = text;
      aboutIntroContainer.appendChild(p);
    });
  }

  // Location & Details inside About card
  const aboutLocation = document.getElementById('about-location');
  if (aboutLocation && basics.location) {
    aboutLocation.textContent = `${basics.location.region}, ${basics.location.country}`;
  }

  const aboutEmail = document.getElementById('about-email');
  if (aboutEmail && basics.email) {
    aboutEmail.textContent = basics.email;
  }

  const aboutRole = document.getElementById('about-role');
  if (aboutRole && basics.label) {
    aboutRole.textContent = basics.label;
  }

  // Strengths Grid
  const strengthsGrid = document.getElementById('strengths-grid');
  if (strengthsGrid && about.strengths) {
    strengthsGrid.innerHTML = '';
    
    // Icon map for strengths
    const strengthIcons = [
      'fa-solid fa-laptop-code',
      'fa-solid fa-cubes-stacked',
      'fa-solid fa-users-gear',
      'fa-solid fa-bolt'
    ];

    about.strengths.forEach((strength, index) => {
      const icon = strengthIcons[index % strengthIcons.length];
      const item = document.createElement('div');
      item.className = 'strength-item reveal';
      item.innerHTML = `
        <div class="strength-icon">
          <i class="${icon}"></i>
        </div>
        <div class="strength-title">${escapeHTML(strength)}</div>
      `;
      strengthsGrid.appendChild(item);
    });
  }
}

/**
 * Render Skills Categories and Pills
 */
function renderSkills(skills) {
  if (!skills) return;

  const skillsContainer = document.getElementById('skills-container');
  if (!skillsContainer) return;

  skillsContainer.innerHTML = '';

  const categoryIcons = {
    "Programming Languages": "fa-solid fa-code",
    "Core Concepts": "fa-solid fa-microchip",
    "Soft Skills": "fa-solid fa-comments"
  };

  skills.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'skill-category-card reveal';
    
    const iconClass = categoryIcons[cat.category] || "fa-solid fa-layer-group";
    
    const tagsHtml = cat.items.map((item, index) => `
      <span class="skill-pill" style="--chip-index:${index}">
        <i class="fa-solid fa-check"></i>
        <span>${escapeHTML(item)}</span>
      </span>
    `).join('');

    card.innerHTML = `
      <div class="skill-card-header">
        <div class="category-icon-box">
          <i class="${iconClass}"></i>
        </div>
        <h3 class="skill-category-title">${escapeHTML(cat.category)}</h3>
      </div>
      <div class="skill-tags-cloud">
        ${tagsHtml}
      </div>
    `;

    skillsContainer.appendChild(card);
  });
}

/**
 * Render Experience / Work Timeline
 */
function renderWork(workList) {
  if (!workList) return;

  const timelineContainer = document.getElementById('work-timeline');
  if (!timelineContainer) return;

  timelineContainer.innerHTML = '';

  workList.forEach(job => {
    const item = document.createElement('div');
    item.className = 'timeline-item reveal';

    const companyHtml = job.website 
      ? `<a href="${escapeHTML(job.website)}" target="_blank" rel="noopener noreferrer" class="job-company">${escapeHTML(job.company)} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i></a>`
      : `<span class="job-company">${escapeHTML(job.company)}</span>`;

    const highlightsHtml = (job.highlights || []).map(hl => `
      <li class="job-highlight-item">
        <i class="fa-solid fa-angle-right"></i>
        <span>${escapeHTML(hl)}</span>
      </li>
    `).join('');

    const linksHtml = (job.links || []).map(link => `
      <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer" class="job-link">
        <i class="${escapeHTML(link.icon || 'fa-solid fa-link')}"></i>
        <span>${escapeHTML(link.label)}</span>
        <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.7rem;"></i>
      </a>
    `).join('');

    item.innerHTML = `
      <div class="timeline-marker"></div>
      <div class="timeline-card">
        <div class="timeline-header-row">
          <div>
            <h3 class="job-role">${escapeHTML(job.position)}</h3>
            <div>${companyHtml}</div>
          </div>
          <span class="job-period">${escapeHTML(job.startDate)} — ${escapeHTML(job.endDate)}</span>
        </div>
        <p class="job-summary">${escapeHTML(job.summary || '')}</p>
        ${highlightsHtml ? `<ul class="job-highlights">${highlightsHtml}</ul>` : ''}
        ${linksHtml ? `<div class="job-links">${linksHtml}</div>` : ''}
      </div>
    `;

    timelineContainer.appendChild(item);
  });
}

/**
 * Render Featured Projects
 */
function renderProjects(projectsList) {
  if (!projectsList) return;

  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;

  projectsGrid.innerHTML = '';

  const projectIcons = [
    'fa-solid fa-wand-magic-sparkles',
    'fa-solid fa-boxes-stacked',
    'fa-solid fa-code-branch'
  ];

  projectsList.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';

    const icon = projectIcons[idx % projectIcons.length];

    const highlightsHtml = (proj.highlights || []).map(h => `
      <span class="project-highlight-badge">${escapeHTML(h)}</span>
    `).join('');

    const keywordsHtml = (proj.keywords || []).map(k => `
      <span class="project-keyword">${escapeHTML(k)}</span>
    `).join('');

    card.innerHTML = `
      <div class="project-banner${proj.image ? ' has-image' : ''}">
        <div class="project-banner-pattern"></div>
        ${proj.image
          ? `<img src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.imageAlt || proj.name)}" class="project-banner-img${proj.imageFit === 'contain' ? ' is-logo' : ''}" loading="lazy">`
          : `<i class="${icon} project-icon-large"></i>`}
      </div>
      <div class="project-content">
        <h3 class="project-title">${escapeHTML(proj.name)}</h3>
        <p class="project-desc">${escapeHTML(proj.description)}</p>
        
        ${proj.highlights && proj.highlights.length ? `
          <div class="project-highlights-box">
            <div class="project-highlights-title">Key Highlights</div>
            <div class="project-highlights-list">
              ${highlightsHtml}
            </div>
          </div>
        ` : ''}

        <div class="project-keywords-box">
          ${keywordsHtml}
        </div>

        <div class="project-links">
          <a href="${escapeHTML(proj.url || '#')}" class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" target="_blank" rel="noopener noreferrer">
            <span>View Project</span>
            <i class="fa-solid fa-arrow-right"></i>
          </a>        </div>
      </div>
    `;

    projectsGrid.appendChild(card);
  });
}

/**
 * Render Education
 */
function renderEducation(educationList) {
  if (!educationList) return;

  const eduContainer = document.getElementById('education-timeline');
  if (!eduContainer) return;

  eduContainer.innerHTML = '';

  educationList.forEach(edu => {
    const card = document.createElement('div');
    card.className = 'edu-card reveal';

    const detailsHtml = (edu.details || []).map(d => `
      <span class="edu-tag">${escapeHTML(d)}</span>
    `).join('');

    const startYear = edu.startDate ? edu.startDate.slice(0, 4) : '';
    const endYear = edu.endDate ? edu.endDate.slice(0, 4) : 'Present';
    const dateStr = startYear ? `${startYear} - ${endYear}` : '';

    card.innerHTML = `
      <div class="edu-degree">${escapeHTML(edu.studyType)} in ${escapeHTML(edu.area)}</div>
      <div class="edu-school">${escapeHTML(edu.institution)}</div>
      ${dateStr ? `<div class="edu-dates"><i class="fa-regular fa-calendar-days"></i> ${dateStr}</div>` : ''}
      ${detailsHtml ? `<div class="edu-details">${detailsHtml}</div>` : ''}
    `;

    eduContainer.appendChild(card);
  });
}

/**
 * Render Certificates
 */
function renderCertificates(certList) {
  if (!certList) return;

  const certContainer = document.getElementById('cert-list');
  if (!certContainer) return;

  certContainer.innerHTML = '';

  certList.forEach(cert => {
    const card = document.createElement('div');
    card.className = 'cert-card reveal';

    const linkHtml = cert.url ? `
      <a href="${escapeHTML(cert.url)}" target="_blank" rel="noopener noreferrer" class="cert-link-btn" title="Verify Certificate">
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    ` : '';

    card.innerHTML = `
      <div>
        <div class="cert-name">${escapeHTML(cert.name)}</div>
        <div class="cert-issuer">${escapeHTML(cert.issuer)}</div>
      </div>
      ${linkHtml}
    `;

    certContainer.appendChild(card);
  });
}

/**
 * Render Languages
 */
function renderLanguages(langList) {
  if (!langList) return;

  const langContainer = document.getElementById('lang-list');
  if (!langContainer) return;

  langContainer.innerHTML = '';

  const fluencyPercentage = {
    'Native': '100%',
    'Fluent': '90%',
    'Professional': '75%',
    'Intermediate': '60%',
    'Basic': '40%'
  };

  langList.forEach(lang => {
    const card = document.createElement('div');
    card.className = 'lang-card reveal';

    const width = fluencyPercentage[lang.fluency] || '80%';

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-name">${escapeHTML(lang.language)}</span>
        <span class="lang-fluency">${escapeHTML(lang.fluency)}</span>
      </div>
      <div class="lang-bar-bg">
        <div class="lang-bar-fill" style="width: ${width};"></div>
      </div>
    `;

    langContainer.appendChild(card);
  });
}

/**
 * Render Contact Details
 */
function renderContact(basics) {
  if (!basics) return;

  const contactEmail = document.getElementById('contact-email-text');
  if (contactEmail && basics.email) {
    contactEmail.textContent = basics.email;
    contactEmail.href = `mailto:${basics.email}`;
  }

  const contactLocation = document.getElementById('contact-location-text');
  if (contactLocation && basics.location) {
    contactLocation.textContent = `${basics.location.region}, ${basics.location.country}`;
  }

  const contactAvailability = document.getElementById('contact-avail-text');
  if (contactAvailability && basics.availability) {
    contactAvailability.textContent = basics.availability;
  }

  // Copy email click handler
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn && basics.email) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(basics.email).then(() => {
        showToast('Email address copied to clipboard!');
      }).catch(() => {
        // Fallback
        showToast('Direct email: ' + basics.email);
      });
    });
  }
}

/**
 * Theme Manager (Dark / Light)
 */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('portfolio-theme');
  
  // Default to dark theme unless user previously chose light
  const initialTheme = storedTheme || 'dark';
  document.documentElement.setAttribute('data-theme', initialTheme);
  updateThemeIcon(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} theme`);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle i');
  if (icon) {
    if (theme === 'light') {
      icon.className = 'fa-solid fa-moon';
    } else {
      icon.className = 'fa-solid fa-sun';
    }
  }
}

/**
 * Top Scroll Progress Indicator
 */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const header = document.querySelector('.site-header');

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }

    if (header) {
      if (winScroll > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });
}

/**
 * Mobile Navigation Menu
 */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggle && navLinks) {
    const setMenuOpen = isOpen => {
      navLinks.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    };
    toggle.addEventListener('click', () => {
      setMenuOpen(!navLinks.classList.contains('open'));
    });

    // Close menu when clicking any nav link
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenuOpen(false);
        toggle.focus();
      }
    });
  }
}

/**
 * Active navigation spy using IntersectionObserver
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-30% 0px -60% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

/**
 * Scroll Reveal Animation via IntersectionObserver
 */
function initRevealAnimations() {
  if (window.revealObserver) {
    document.querySelectorAll('.reveal:not([data-reveal-observed])').forEach(el => observeReveal(el));
    return;
  }
  const revealElements = document.querySelectorAll('.reveal');
  window.revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        if (entry.target.classList.contains('edu-card')) entry.target.parentElement.classList.add('active');
        obs.unobserve(entry.target);
        entry.target.removeAttribute('data-reveal-observed');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(observeReveal);
}

function observeReveal(el) {
  if (!window.revealObserver || el.dataset.revealObserved) return;
  el.dataset.revealObserved = 'true';
  window.revealObserver.observe(el);
}

// Hero tilt and return-to-top use pointer/scroll events only on capable devices.
function initHeroMotion() {
  const card = document.querySelector('.terminal-card');
  if (card && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const visual = card.closest('.hero-visual');
    visual.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${-y * 4}deg`);
      card.style.setProperty('--tilt-y', `${x * 4}deg`);
    });
    visual.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  }
}

function initTerminalTyping() {
  const body = document.querySelector('.terminal-body');
  if (!body || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const template = document.createElement('template');
  template.innerHTML = body.innerHTML;
  const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  let charIndex = 0;
  textNodes.forEach(textNode => {
    const fragment = document.createDocumentFragment();
    [...textNode.textContent].forEach(character => {
      const span = document.createElement('span');
      span.className = 'terminal-char';
      span.textContent = character;
      span.style.setProperty('--char-delay', `${450 + charIndex * 12}ms`);
      fragment.appendChild(span);
      charIndex += 1;
    });
    textNode.replaceWith(fragment);
  });
  body.replaceChildren(template.content, Object.assign(document.createElement('span'), { className: 'typing-cursor', ariaHidden: 'true' }));
}

function initBackToTop() {
  const button = document.querySelector('.scroll-top-btn');
  if (!button) return;
  const update = () => button.classList.toggle('visible', window.scrollY > 420);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// Gentle pointer pull for buttons on desktop; CSS owns the visible hover style.
function initMagneticButtons() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.btn, .copy-email-btn').forEach(button => {
    button.addEventListener('pointermove', event => {
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--mag-x', `${(event.clientX - rect.left - rect.width / 2) * .08}px`);
      button.style.setProperty('--mag-y', `${(event.clientY - rect.top - rect.height / 2) * .08}px`);
    });
    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--mag-x', '0px');
      button.style.setProperty('--mag-y', '0px');
    });
  });
}

// Soft pointer-following highlight gives project cards a little depth on desktop.
function initProjectSpotlight() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--spot-x');
      card.style.removeProperty('--spot-y');
    });
  });
}

// Internal links get a short content fade while native smooth scrolling handles movement.
function initSectionTransitions() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      document.body.classList.add('section-transitioning');
      setTimeout(() => document.body.classList.remove('section-transitioning'), 420);
    });
  });
}

/**
 * Contact Form Interaction
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const message = document.getElementById('form-message').value;
      const submitButton = form.querySelector('[type="submit"]');
      submitButton.disabled = true;
      try {
        const response = await fetch('/api/contact', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message })
        });
        if (!response.ok) throw new Error('Unable to send your message right now.');
        showToast('Message sent successfully.');
        form.reset();
      } catch (error) {
        showToast(error.message || 'Message could not be sent. Please email directly.');
      } finally {
        submitButton.disabled = false;
      }
    });
  }
}

/**
 * Toast Notification System
 */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fa-solid fa-circle-check"></i>
    <span>${escapeHTML(message)}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Remove after 3.2 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3200);
}

/**
 * HTML Escaping helper for safe rendering
 */
function escapeHTML(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
