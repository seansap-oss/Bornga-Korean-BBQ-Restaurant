/* ============================================
   BORNGA — MAIN JAVASCRIPT
   Premium Korean BBQ Restaurant
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.remove('loading');
    }, 2400);
  });
  // Fallback: remove preloader after 4s max
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 4000);

  /* ---------- CURSOR GLOW ---------- */
  const cursorGlow = document.getElementById('cursorGlow');
  let cursorX = 0, cursorY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
  });

  function animateCursor() {
    glowX += (cursorX - glowX) * 0.08;
    glowY += (cursorY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  /* ---------- NAVBAR SCROLL EFFECT ---------- */
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- LOCATION DROPDOWN ---------- */
  const locationDropdown = document.getElementById('locationDropdown');
  const dropdownLinks = locationDropdown.querySelectorAll('.dropdown-menu a');

  locationDropdown.querySelector('.dropdown-trigger').addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      locationDropdown.classList.toggle('open');
    }
  });

  dropdownLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      dropdownLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      locationDropdown.classList.remove('open');
    });
  });

  /* ---------- EMBER PARTICLE SYSTEM ---------- */
  const emberCanvas = document.getElementById('emberCanvas');
  const ctx = emberCanvas.getContext('2d');
  let embers = [];
  let animFrame;

  function resizeCanvas() {
    const hero = document.querySelector('.hero');
    emberCanvas.width = hero.offsetWidth;
    emberCanvas.height = hero.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Ember {
    constructor() { this.reset(); }

    reset() {
      this.x = Math.random() * emberCanvas.width;
      this.y = emberCanvas.height + 10;
      this.size = Math.random() * 3 + 1;
      this.speedY = -(Math.random() * 1.2 + 0.3);
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.opacity = Math.random() * 0.7 + 0.3;
      this.decay = Math.random() * 0.003 + 0.001;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.02 + 0.01;
      // Color: warm orange to gold
      const r = 200 + Math.floor(Math.random() * 55);
      const g = 100 + Math.floor(Math.random() * 80);
      const b = 20 + Math.floor(Math.random() * 30);
      this.color = `${r},${g},${b}`;
    }

    update() {
      this.wobble += this.wobbleSpeed;
      this.x += this.speedX + Math.sin(this.wobble) * 0.3;
      this.y += this.speedY;
      this.opacity -= this.decay;

      if (this.opacity <= 0 || this.y < -20) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.opacity * 0.15})`;
      ctx.fill();
    }
  }

  // Create embers
  for (let i = 0; i < 50; i++) {
    const ember = new Ember();
    ember.y = Math.random() * emberCanvas.height; // Spread initially
    embers.push(ember);
  }

  function animateEmbers() {
    ctx.clearRect(0, 0, emberCanvas.width, emberCanvas.height);
    embers.forEach(e => { e.update(); e.draw(); });
    animFrame = requestAnimationFrame(animateEmbers);
  }
  animateEmbers();

  // Pause embers when hero is not visible
  const heroSection = document.getElementById('hero');
  const emberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!animFrame) animateEmbers();
      } else {
        cancelAnimationFrame(animFrame);
        animFrame = null;
      }
    });
  }, { threshold: 0.1 });
  emberObserver.observe(heroSection);

  /* ---------- MENU DATA & RENDERING ---------- */
  const menuItems = [
    {
      id: 1, category: 'premium', title: 'Wagyu Beef Brisket',
      price: '$68', desc: 'Marbled A5 Wagyu, charcoal-seared to perfection with house soy marinade.',
      tags: ['Signature', 'Premium'], image: 'assets/menu-wagyu.jpg'
    },
    {
      id: 2, category: 'premium', title: 'Prime Bone-In Short Rib',
      price: '$58', desc: 'Dry-aged 45 days, house-marinated in traditional gochujang blend.',
      tags: ['Dry-Aged', 'Bold'], image: 'assets/menu-shortrib.jpg'
    },
    {
      id: 3, category: 'premium', title: 'Hanwoo Beef Ribeye',
      price: '$72', desc: 'Rare Korean Hanwoo, hand-cut and grilled over premium binchotan charcoal.',
      tags: ['Rare Cut', 'Premium'], image: 'assets/menu-hanwoo.jpg'
    },
    {
      id: 4, category: 'premium', title: 'Kurobuta Pork Belly',
      price: '$42', desc: 'Heritage Berkshire pork, thinly sliced with garlic-shiso marinade.',
      tags: ['Heritage', 'Rich'], image: 'assets/menu-pork.jpg'
    },
    {
      id: 5, category: 'premium', title: 'Tiger Prawns',
      price: '$48', desc: 'Black tiger prawns grilled in shell with chili-garlic butter.',
      tags: ['Seafood', 'Spiced'], image: 'assets/menu-prawns.jpg'
    },
    {
      id: 6, category: 'premium', title: 'Lamb Shoulder',
      price: '$54', desc: 'Slow-marinated Australian lamb, charcoal-grilled with cumin and sesame.',
      tags: ['Premium', 'Aromatic'], image: 'assets/menu-lamb.jpg'
    },
    {
      id: 7, category: 'specials', title: 'Bornga Kimchi Jjigae',
      price: '$28', desc: 'Hearty fermented kimchi stew with pork belly, tofu, and scallion rice.',
      tags: ['Traditional', 'Comfort'], image: 'assets/menu-jjigae.jpg'
    },
    {
      id: 8, category: 'specials', title: 'Bulgogi Bibimbap',
      price: '$32', desc: 'Sizzling stone pot bibimbap with premium bulgogi, seasonal vegetables, and egg.',
      tags: ['House Favourite', 'Balanced'], image: 'assets/menu-bibimbap.jpg'
    },
    {
      id: 9, category: 'specials', title: 'Seafood Pancake',
      price: '$26', desc: 'Crispy haemul pajeon with prawn, squid, and spring onion in light batter.',
      tags: ['Shared', 'Crispy'], image: 'assets/menu-pancake.jpg'
    },
    {
      id: 10, category: 'specials', title: 'Japchae Noodles',
      price: '$24', desc: 'Sweet potato glass noodles stir-fried with beef, spinach, and mushrooms.',
      tags: ['Classic', 'Silky'], image: 'assets/menu-japchae.jpg'
    },
    {
      id: 11, category: 'specials', title: 'Bossam Platter',
      price: '$36', desc: 'Slow-braised pork belly with pickled radish, ssam lettuce, and house sauces.',
      tags: ['Platter', 'Shared'], image: 'assets/menu-bossam.jpg'
    },
    {
      id: 12, category: 'specials', title: 'Galbi Tang',
      price: '$30', desc: 'Rich short rib soup with clear broth, radish, egg, and hand-cut noodles.',
      tags: ['Soup', 'Warming'], image: 'assets/menu-galbitang.jpg'
    },
    {
      id: 13, category: 'drinks', title: 'Soju Mojito',
      price: '$18', desc: 'Premium Jinro soju shaken with fresh mint, lime, and a hint of yuzu.',
      tags: ['Refreshing', 'Soju'], image: 'assets/menu-sojumojito.jpg'
    },
    {
      id: 14, category: 'drinks', title: 'Chamisul Classic',
      price: '$12', desc: 'Ice-cold Jinro Chamisul soju, served traditionally in a frozen glass.',
      tags: ['Classic', 'Pure'], image: 'assets/menu-chamisul.jpg'
    },
    {
      id: 15, category: 'drinks', title: 'Charcoal Old Fashioned',
      price: '$22', desc: 'Activated charcoal-infused bourbon with smoked maple and Angostura bitters.',
      tags: ['Signature', 'Smoky'], image: 'assets/menu-chamisul.jpg'
    },
    {
      id: 16, category: 'drinks', title: 'Yuzu Highball',
      price: '$16', desc: 'Japanese whisky, yuzu cordial, and sparkling soda over hand-cut ice.',
      tags: ['Light', 'Citrus'], image: 'assets/menu-sojumojito.jpg'
    },
    {
      id: 17, category: 'drinks', title: 'Makgeolli Flight',
      price: '$28', desc: 'Three artisan Korean rice wines — traditional, peach, and chestnut.',
      tags: ['Flight', 'Artisan'], image: 'assets/menu-chamisul.jpg'
    },
    {
      id: 18, category: 'drinks', title: 'Tiger Beer',
      price: '$10', desc: 'Ice-cold Tiger Beer, the perfect pairing for Korean BBQ.',
      tags: ['Beer', 'Classic'], image: 'assets/menu-sojumojito.jpg'
    }
  ];

  const menuGrid = document.getElementById('menuGrid');
  const menuTabs = document.querySelectorAll('.menu-tab');
  let currentTab = 'all';

  // Gradient placeholders for menu cards
  const categoryGradients = {
    premium: 'radial-gradient(ellipse at 30% 70%, rgba(158,27,27,0.18) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(197,160,89,0.1) 0%, transparent 50%), linear-gradient(135deg, #141412 0%, #1E1810 50%, #141412 100%)',
    specials: 'radial-gradient(ellipse at 50% 80%, rgba(197,160,89,0.12) 0%, transparent 50%), radial-gradient(ellipse at 20% 40%, rgba(158,27,27,0.08) 0%, transparent 50%), linear-gradient(135deg, #141412 0%, #181612 50%, #141412 100%)',
    drinks: 'radial-gradient(ellipse at 60% 60%, rgba(100,180,120,0.08) 0%, transparent 50%), radial-gradient(ellipse at 30% 30%, rgba(197,160,89,0.06) 0%, transparent 50%), linear-gradient(135deg, #141412 0%, #161814 50%, #141412 100%)'
  };

  function renderMenu(category) {
    const items = category === 'all'
      ? menuItems
      : menuItems.filter(item => item.category === category);

    const existingCards = menuGrid.querySelectorAll('.menu-card');
    existingCards.forEach(card => card.classList.add('fade-out'));

    setTimeout(() => {
      menuGrid.innerHTML = items.map((item, i) => `
        <div class="menu-card fade-in" style="animation-delay: ${i * 60}ms">
          <div class="menu-card-image" style="background: ${categoryGradients[item.category] || categoryGradients.premium}">
            <img src="${item.image}" alt="${item.title}" loading="lazy"
                 onerror="this.style.display='none'">
          </div>
          <div class="menu-card-body">
            <div class="menu-card-header">
              <span class="menu-card-title">${item.title}</span>
              <span class="menu-card-price">${item.price}</span>
            </div>
            <p class="menu-card-desc">${item.desc}</p>
            <div class="menu-card-tags">
              ${item.tags.map(tag => `<span class="menu-tag">${tag}</span>`).join('')}
            </div>
          </div>
        </div>
      `).join('');
    }, existingCards.length ? 200 : 0);
  }

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      if (target === currentTab) return;
      currentTab = target;
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(target);
    });
  });

  renderMenu('all');

  /* ---------- GALLERY LIGHTBOX ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const galleryItems = document.querySelectorAll('.gallery-item');
  let currentLightboxIndex = 0;

  function openLightbox(index) {
    currentLightboxIndex = index;
    const img = galleryItems[index].querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCounter.textContent = `${index + 1} / ${galleryItems.length}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    currentLightboxIndex = (currentLightboxIndex + dir + galleryItems.length) % galleryItems.length;
    const img = galleryItems[currentLightboxIndex].querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${galleryItems.length}`;
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  lightboxNext.addEventListener('click', () => navigateLightbox(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  /* ---------- BOOKING FORM ---------- */
  const bookingForm = document.getElementById('bookingForm');
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = bookingForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Reservation Confirmed!';
    btn.style.background = '#2D7A3A';
    btn.style.boxShadow = '0 0 20px rgba(45,122,58,0.4)';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.boxShadow = '';
      bookingForm.reset();
    }, 2500);
  });

  /* ---------- SCROLL REVEAL ---------- */
  const revealElements = document.querySelectorAll(
    '.section-label, .section-title, .story-block, .story-image-container, ' +
    '.menu-tabs, .menu-grid, .exp-card, .gallery-item, .booking-form, ' +
    '.footer-grid, .footer-bottom'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ---------- SMOOTH SCROLL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- SET MIN DATE ---------- */
  const bookDate = document.getElementById('bookDate');
  if (bookDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    bookDate.min = `${yyyy}-${mm}-${dd}`;
  }

});
