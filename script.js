/* ==========================================================================
   CYBERSECURITY & SOC ANALYST PORTFOLIO — INTERACTIVE SCRIPT
   Shared Engine: Mobile Navigation Drawer, Scroll Reveal, Count-up, Bar Charts, Contact Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileDrawer();
  initNavHighlight();
  initScrollReveal();
  initCountUpStats();
  initBarCharts();
  initCardTilt();
  initContactForm();
});

/* ---------- 0. MOBILE NAVIGATION DRAWER ---------- */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-toggle-btn');
  const drawer = document.getElementById('mobile-drawer');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('active');
    if (isOpen) {
      drawer.classList.remove('active');
      toggleBtn.textContent = '☰';
    } else {
      drawer.classList.add('active');
      toggleBtn.textContent = '✕';
    }
  });

  // Close mobile menu on clicking any link
  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('active');
      toggleBtn.textContent = '☰';
    });
  });
}

/* ---------- 1. ACTIVE NAV HIGHLIGHTING ---------- */
function initNavHighlight() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-drawer a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    
    if (currentPath.endsWith(href) || (href === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('portfolio/')))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ---------- 2. SCROLL REVEAL ANIMATION ---------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* ---------- 3. COUNT-UP STAT ANIMATION ---------- */
function initCountUpStats() {
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1800; // 1.8 seconds
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current) + suffix;
          }
        }, stepTime);

        obs.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  statNumbers.forEach(el => observer.observe(el));
}

/* ---------- 4. ANIMATED BAR CHARTS ---------- */
function initBarCharts() {
  // Horizontal Bar Chart Fills
  const barFills = document.querySelectorAll('.bar-fill[data-width]');
  if (barFills.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const targetWidth = el.getAttribute('data-width');
          el.style.width = targetWidth;
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.2 });

    barFills.forEach(bar => observer.observe(bar));
  }

  // Monthly Vertical Column Bars
  const colBars = document.querySelectorAll('.col-bar[data-height]');
  if (colBars.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const targetHeight = el.getAttribute('data-height');
          el.style.height = targetHeight;
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.2 });

    colBars.forEach(bar => observer.observe(bar));
  }
}

/* ---------- 5. PARALLAX CARD TILT EFFECT ---------- */
function initCardTilt() {
  const cards = document.querySelectorAll('.nav-card, .featured-card, .stat-card');
  
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const tiltX = (y - centerY) / 20;
      const tiltY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ---------- 6. DIRECT CONTACT FORM HANDLER TO GMAIL ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusDiv = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (statusDiv) {
      statusDiv.style.display = 'block';
      statusDiv.innerHTML = '<span style="color: var(--accent-cyan); font-family: var(--font-mono);">Sending message to mtalha27709@gmail.com...</span>';
    }

    try {
      const response = await fetch('https://formspree.io/f/xvgopkno', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _replyto: email,
          _subject: `Portfolio Contact Inquiry from ${name}`
        })
      });

      if (response.ok) {
        if (statusDiv) {
          statusDiv.innerHTML = `<span style="color: var(--accent-green); font-weight: 700; font-family: var(--font-mono);">✔ Thank you ${name}! Your message has been sent directly to mtalha27709@gmail.com.</span>`;
        }
        form.reset();
      } else {
        throw new Error('Fallback to Web Mail');
      }
    } catch (err) {
      // Fallback to pre-filled Gmail Compose Window
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nSender Email: ${email}\n\nMessage:\n${message}`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=mtalha27709@gmail.com&su=${subject}&body=${body}`;
      
      window.open(gmailUrl, '_blank');

      if (statusDiv) {
        statusDiv.innerHTML = `<span style="color: var(--accent-green); font-weight: 700; font-family: var(--font-mono);">✔ Direct Gmail Compose window opened to send to mtalha27709@gmail.com!</span>`;
      }
    }
  });
}
