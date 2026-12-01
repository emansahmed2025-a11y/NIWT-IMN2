/* ============================================================
   NIWT-IMN — Egyptian Heritage Restaurant
   script.js — All interactivity, bilingual, RTL, menu, gallery, form
   ------------------------------------------------------------
   EDIT QUICKLY:
   - Menu dishes/prices → MENU_DATA below
   - Contact details    → in index.html (Contact section) + footer
   ============================================================ */

'use strict';

/* ============================================================
   1. MENU DATA
   ------------------------------------------------------------
   Edit dishes, prices, descriptions here. They render into #menuGrid.
   - cat must match a data-cat on a .menu__filter button
   - image is relative to project root (images/...)
   ============================================================ */
const MENU_DATA = [
  // ---------- Appetizers ----------
  {
    cat: 'appetizers',
    image: 'images/food/appetizer-mezze.jpg',
    name_en: 'Royal Mezze Platter',
    name_ar: 'طبق المزة الملكي',
    desc_en: 'Hummus, baba ganoush, falafel, stuffed vine leaves, olives and warm pita.',
    desc_ar: 'حمص، بابا غنوج، طعمية، ورق عنب محشي، زيتون، وخبز بيتى دافئ.',
    price: '180 EGP'
  },
  {
    cat: 'appetizers',
    image: 'images/food/appetizer-feteer.jpg',
    name_en: 'Feteer with Cheese',
    name_ar: 'فطير بالجبن',
    desc_en: 'Flaky Egyptian pastry layered with aged white cheese and butter.',
    desc_ar: 'فطير مصري多层 بجبن أبيض قديم وزبدة.',
    price: '120 EGP'
  },
  {
    cat: 'appetizers',
    image: 'images/food/sandwich-falafel.jpg',
    name_en: 'Stuffed Vine Leaves',
    name_ar: 'ورق عنب محشي',
    desc_en: 'Hand-rolled vine leaves filled with seasoned rice, herbs and a touch of lemon.',
    desc_ar: 'ورق عنب محشو يدوياً بأرز متبل وأعشاب ولمسة ليمون.',
    price: '90 EGP'
  },

  // ---------- Soups ----------
  {
    cat: 'soups',
    image: 'images/food/soup-molokhia.jpg',
    name_en: 'Molokhia Soup',
    name_ar: 'شوربة الملوخية',
    desc_en: 'Slow-simmered green molokhia with grilled chicken and crispy bread cubes.',
    desc_ar: 'ملوخية خضراء مطهية على نار هادئة مع دجاج مشوي ومكعبات خبز مقرمشة.',
    price: '95 EGP'
  },
  {
    cat: 'soups',
    image: 'images/food/soup-seafood.jpg',
    name_en: 'Seafood Omar Soup',
    name_ar: 'شوربة عمر بالمأكولات البحرية',
    desc_en: 'Creamy seafood broth with shrimp, fish and a hint of saffron.',
    desc_ar: 'حساء كريمي بالمأكولات البحرية مع روبيان وسمك ولمسة زعفران.',
    price: '140 EGP'
  },
  {
    cat: 'soups',
    image: 'images/food/soup-molokhia.jpg',
    name_en: 'Lentil Soup',
    name_ar: 'شوربة العدس',
    desc_en: 'Velvety yellow lentil soup with cumin, lemon and a drizzle of olive oil.',
    desc_ar: 'شوربة عدس أصفر مخملية مع كمون وليمون ورشة زيت زيتون.',
    price: '75 EGP'
  },

  // ---------- Main Dishes ----------
  {
    cat: 'mains',
    image: 'images/food/featured-grilled-mixed-grill.jpg',
    name_en: 'Royal Mixed Grill',
    name_ar: 'المشاوي الملكية',
    desc_en: 'Lamb kofta, shish tawook and kebab over charcoal, with grilled tomatoes and tahini.',
    desc_ar: 'كفتة لحم ضأن، شيش طاووق، وكباب على الفحم، مع طماطم مشوية وطحينة.',
    price: '450 EGP'
  },
  {
    cat: 'mains',
    image: 'images/food/main-grilled-lamb-chops.jpg',
    name_en: 'Grilled Lamb Chops',
    name_ar: 'ضأن مشوي',
    desc_en: 'Herb-crusted lamb chops with grilled vegetables and tahini sauce.',
    desc_ar: 'ضأن متبل بالأعشاب مع خضار مشوية وصلصة الطحينة.',
    price: '380 EGP'
  },
  {
    cat: 'mains',
    image: 'images/food/main-shish-tawook.jpg',
    name_en: 'Shish Tawook',
    name_ar: 'شيش طاووق',
    desc_en: 'Marinated chicken skewers, garlic sauce, pickles and grilled bread.',
    desc_ar: 'أسياخ دجاج متبلة، صلصة ثوم، مخللات، وخبز مشوي.',
    price: '240 EGP'
  },
  {
    cat: 'mains',
    image: 'images/food/featured-stuffed-pigeon.jpg',
    name_en: 'Stuffed Hamam Pigeon',
    name_ar: 'حمام محشي',
    desc_en: 'A Pharaonic delicacy — pigeon stuffed with seasoned rice and pine nuts, roasted to gold.',
    desc_ar: 'أكلة فرعونية — حمام محشي بأرز متبل وحبوب الصنوبر، مشوي حتى الذهبي.',
    price: '320 EGP'
  },
  {
    cat: 'mains',
    image: 'images/food/featured-seafood-sayadeya.jpg',
    name_en: 'Nile Sayadeya',
    name_ar: 'صيادية النيل',
    desc_en: 'Fresh Nile perch baked with caramelized onion rice and spiced tomato fond.',
    desc_ar: 'سمك بلطي نيلي طازج مع أرز بصل مكرمل ومرق طماطم متبل غني.',
    price: '280 EGP'
  },
  {
    cat: 'mains',
    image: 'images/food/main-koshari.jpg',
    name_en: 'Koshari Royale',
    name_ar: 'كشري ملكي',
    desc_en: 'Egyptian koshari elevated — rice, lentils, pasta, chickpeas, crispy onions, tomato sauce.',
    desc_ar: 'كشري مصري راقٍ — أرز، عدس، مكرونة، حمص، بصل مقرمش، صلصة طماطم.',
    price: '150 EGP'
  },
  {
    cat: 'mains',
    image: 'images/food/main-molokhia-chicken.jpg',
    name_en: 'Molokhia with Chicken',
    name_ar: 'ملوخية بالدجاج',
    desc_en: 'Traditional molokhia served with grilled chicken and fragrant rice.',
    desc_ar: 'ملوخية تقليدية مع دجاج مشوي وأرز عطري.',
    price: '210 EGP'
  },

  // ---------- Sandwiches ----------
  {
    cat: 'sandwiches',
    image: 'images/food/sandwich-falafel.jpg',
    name_en: 'Falafel Sandwich',
    name_ar: 'ساندويتش طعمية',
    desc_en: 'Crispy falafel, fresh herbs, tomatoes and tahini in warm flatbread.',
    desc_ar: 'طعمية مقرمشة، أعشاب طازجة، طماطم، وطحينة في خبز دافئ.',
    price: '65 EGP'
  },
  {
    cat: 'sandwiches',
    image: 'images/food/sandwich-shawarma.jpg',
    name_en: 'Chicken Shawarma',
    name_ar: 'شاورما دجاج',
    desc_en: 'Marinated chicken shawarma, garlic sauce, pickles and fries in flatbread.',
    desc_ar: 'شاورما دجاج متبلة، صلصة ثوم، مخللات، وبطاطس في خبز.',
    price: '95 EGP'
  },
  {
    cat: 'sandwiches',
    image: 'images/food/sandwich-falafel.jpg',
    name_en: 'Foul Sandwich',
    name_ar: 'ساندويتش فول',
    desc_en: 'Slow-cooked fava beans with olive oil, lemon, cumin and parsley.',
    desc_ar: 'فول مطهي ببطء مع زيت زيتون، ليمون، كمون، وبقدونس.',
    price: '55 EGP'
  },

  // ---------- Desserts ----------
  {
    cat: 'desserts',
    image: 'images/food/dessert-om-ali.jpg',
    name_en: 'Om Ali',
    name_ar: 'أم علي',
    desc_en: 'Egyptian bread pudding with milk, nuts, raisins and coconut, golden top.',
    desc_ar: 'بودينج خبز مصري بالحليب والمكسرات والزبيب وجوز الهند، ذهبي الوجه.',
    price: '85 EGP'
  },
  {
    cat: 'desserts',
    image: 'images/food/dessert-basbousa.jpg',
    name_en: 'Basbousa',
    name_ar: 'بسبوسة',
    desc_en: 'Semolina cake soaked in syrup, garnished with almonds.',
    desc_ar: 'كيكة سميد منقوعة في الشيرة، مزينة باللوز.',
    price: '65 EGP'
  },
  {
    cat: 'desserts',
    image: 'images/gallery/gallery-dessert-trio.jpg',
    name_en: 'Konafa',
    name_ar: 'كنافة',
    desc_en: 'Shredded pastry layered with cream, nuts and golden syrup.',
    desc_ar: 'كنافة شعر بطبقات قشطة ومكسرات وشيرة ذهبية.',
    price: '90 EGP'
  },

  // ---------- Beverages ----------
  {
    cat: 'beverages',
    image: 'images/food/beverage-karkade.jpg',
    name_en: 'Karkade (Hibiscus)',
    name_ar: 'كركديه',
    desc_en: 'Deep red hibiscus infusion, served chilled with mint.',
    desc_ar: 'منقوع كركديه أحمر عميق، يُقدَّم مثلج بالنعناع.',
    price: '45 EGP'
  },
  {
    cat: 'beverages',
    image: 'images/food/beverage-sahlab.jpg',
    name_en: 'Sahlab',
    name_ar: 'سحلب',
    desc_en: 'Warm milk drink topped with cinnamon, pistachios and coconut.',
    desc_ar: 'مشروب حليب دافئ مزين بالقرفة والفستق وجوز الهند.',
    price: '55 EGP'
  },
  {
    cat: 'beverages',
    image: 'images/food/beverage-karkade.jpg',
    name_en: 'Fresh Juices',
    name_ar: 'عصائر طازجة',
    desc_en: 'Seasonal selection — mango, guava, sugarcane, orange.',
    desc_ar: 'تشكيلة موسمية — مانجو، جوافة، قصب السكر، برتقال.',
    price: '50 EGP'
  },
  {
    cat: 'beverages',
    image: 'images/food/beverage-sahlab.jpg',
    name_en: 'Turkish Coffee',
    name_ar: 'قهوة تركي',
    desc_en: 'Traditionally brewed Turkish coffee served with dark chocolate.',
    desc_ar: 'قهوة تركي محضَّرة تقليدياً تُقدَّم مع شوكولاتة داكنة.',
    price: '40 EGP'
  }
];

/* ============================================================
   2. LANGUAGE / RTL STATE
   ============================================================ */
let currentLang = 'en'; // 'en' or 'ar'

/**
 * Apply a language to the entire document.
 * - Updates text content of every [data-en]/[data-ar] element
 * - Updates placeholders of every [data-en-ph]/[data-ar-ph] input
 * - Toggles <html dir> and <html lang>
 * - Persists choice in localStorage
 */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

  // Text content
  document.querySelectorAll('[data-en]').forEach((el) => {
    const txt = el.getAttribute('data-' + lang);
    if (txt != null) el.textContent = txt;
  });

  // Placeholders
  document.querySelectorAll('[data-en-ph]').forEach((el) => {
    const ph = el.getAttribute('data-' + lang + '-ph');
    if (ph != null) el.setAttribute('placeholder', ph);
  });

  // Language switch buttons
  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });

  // Re-render menu (so names/descriptions update)
  renderMenu(currentMenuFilter);

  // Persist
  try { localStorage.setItem('niwt-imn-lang', lang); } catch (_) {}
}

/* ============================================================
   3. NAVIGATION
   ============================================================ */
function initNav() {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('a');

  // Solid nav on scroll
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  burger.addEventListener('click', () => {
    burger.classList.toggle('is-open');
    navLinks.classList.toggle('is-open');
  });

  // Close mobile menu when a link is clicked
  links.forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('is-open');
      navLinks.classList.remove('is-open');
    });
  });

  // Active link highlight on scroll (using IntersectionObserver)
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const linkMap = new Map();
  links.forEach((l) => {
    const href = l.getAttribute('href');
    if (href && href.startsWith('#')) linkMap.set(href.slice(1), l);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => l.classList.remove('is-active'));
        const activeLink = linkMap.get(entry.target.id);
        if (activeLink) activeLink.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((s) => observer.observe(s));
}

/* ============================================================
   4. SMOOTH SCROLL
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   5. MENU RENDERING & FILTERING
   ============================================================ */
let currentMenuFilter = 'all';

function renderMenu(filter) {
  currentMenuFilter = filter;
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const items = MENU_DATA.filter((d) => (filter === 'all' || d.cat === filter));

  items.forEach((item, idx) => {
    const name = (currentLang === 'ar') ? item.name_ar : item.name_en;
    const desc = (currentLang === 'ar') ? item.desc_ar : item.desc_en;
    const catLabel = getCategoryLabel(item.cat);

    const card = document.createElement('article');
    card.className = 'menu-card';
    card.style.animationDelay = (idx * 0.05) + 's';
    card.innerHTML = `
      <div class="menu-card__img">
        <img src="${item.image}" alt="${escapeHtml(name)}" loading="lazy" />
        <span class="menu-card__cat">${escapeHtml(catLabel)}</span>
      </div>
      <div class="menu-card__body">
        <div class="menu-card__head">
          <h3 class="menu-card__name">${escapeHtml(name)}</h3>
          <span class="menu-card__price">${escapeHtml(item.price)}</span>
        </div>
        <p class="menu-card__desc">${escapeHtml(desc)}</p>
      </div>
    `;
    grid.appendChild(card);
  });

  if (items.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-dim);padding:3rem;">No items in this category.</p>`;
  }
}

function getCategoryLabel(cat) {
  const labels = {
    appetizers: { en: 'Appetizers', ar: 'المقبلات' },
    soups:      { en: 'Soups',      ar: 'الشوربات' },
    mains:      { en: 'Main Dishes', ar: 'الأطباق الرئيسية' },
    sandwiches: { en: 'Sandwiches', ar: 'الساندويتشات' },
    desserts:   { en: 'Desserts',   ar: 'الحلويات' },
    beverages:  { en: 'Beverages',  ar: 'المشروبات' }
  };
  return labels[cat] ? labels[cat][currentLang] : cat;
}

function initMenuFilters() {
  const filters = document.querySelectorAll('.menu__filter');
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderMenu(btn.dataset.cat);
    });
  });
}

/* ============================================================
   6. GALLERY LIGHTBOX
   ============================================================ */
function initLightbox() {
  const lb       = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightboxImg');
  const lbClose  = document.getElementById('lightboxClose');
  const lbPrev   = document.getElementById('lightboxPrev');
  const lbNext   = document.getElementById('lightboxNext');
  const items    = Array.from(document.querySelectorAll('#galleryGrid .gallery__item img'));
  if (!lb || items.length === 0) return;

  let current = 0;

  const open = (idx) => {
    current = idx;
    lbImg.src = items[idx].src;
    lbImg.alt = items[idx].alt || '';
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  const show = (idx) => {
    current = (idx + items.length) % items.length;
    lbImg.src = items[current].src;
    lbImg.alt = items[current].alt || '';
  };

  items.forEach((img, idx) => {
    img.parentElement.addEventListener('click', () => open(idx));
  });
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', () => show(current - 1));
  lbNext.addEventListener('click', () => show(current + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

/* ============================================================
   7. RESERVATION FORM
   ============================================================ */
function initReservationForm() {
  const form = document.getElementById('reservationForm');
  if (!form) return;

  const successBox  = document.getElementById('formSuccess');
  const successText = document.getElementById('formSuccessText');
  const resetBtn    = document.getElementById('formReset');

  // Set min date to today
  const dateInput = document.getElementById('rDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const showError = (field, show) => {
    const row = field.closest('.form-row');
    if (row) row.classList.toggle('has-error', show);
  };

  const validators = {
    name:  (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    phone: (v) => /^[+\d\s()-]{7,}$/.test(v.trim()),
    date:  (v) => !!v
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    ['name', 'email', 'phone', 'date'].forEach((key) => {
      const field = form.elements[key];
      if (!field) return;
      const ok = validators[key](field.value);
      showError(field, !ok);
      if (!ok) valid = false;
    });

    if (!valid) return;

    // Build confirmation message
    const data = {
      name:   form.elements.name.value.trim(),
      email:  form.elements.email.value.trim(),
      phone:  form.elements.phone.value.trim(),
      guests: form.elements.guests.value,
      date:   form.elements.date.value,
      time:   form.elements.time.value,
      requests: form.elements.requests.value.trim()
    };

    const msg = (currentLang === 'ar')
      ? `شكراً ${data.name}. تم استلام طلب حجزك لـ ${data.guests} ضيف في ${data.date} الساعة ${data.time}. سنتواصل معك على ${data.email} أو ${data.phone} لتأكيد الحجز.`
      : `Thank you, ${data.name}. Your reservation request for ${data.guests} guest(s) on ${data.date} at ${data.time} has been received. We will contact you at ${data.email} or ${data.phone} to confirm.`;

    successText.textContent = msg;
    form.querySelectorAll('input, select, button[type="submit"]').forEach((el) => {
      el.style.display = 'none';
    });
    document.querySelectorAll('.form-row').forEach((r) => r.style.display = 'none');
    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.querySelectorAll('input, select, button[type="submit"]').forEach((el) => {
        el.style.display = '';
      });
      document.querySelectorAll('.form-row').forEach((r) => r.style.display = '');
      successBox.hidden = true;
    });
  }

  // Clear error on input
  form.addEventListener('input', (e) => {
    if (e.target.matches('input, select')) {
      showError(e.target, false);
    }
  });
}

/* ============================================================
   8. REVEAL ON SCROLL
   ============================================================ */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reveals.length === 0) {
    reveals.forEach((r) => r.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach((r) => obs.observe(r));
}

/* ============================================================
   9. LANGUAGE SWITCHER
   ============================================================ */
function initLangSwitch() {
  const btns = document.querySelectorAll('.lang-switch__btn');
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang !== currentLang) applyLanguage(lang);
    });
  });
}

/* ============================================================
   10. PAGE LOADER
   ============================================================ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 400);
  });
  // Safety: hide after 3s no matter what
  setTimeout(() => loader.classList.add('is-hidden'), 3000);
}

/* ============================================================
   11. FOOTER YEAR
   ============================================================ */
function initYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

/* ============================================================
   12. UTILITIES
   ============================================================ */
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================================
   13. INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Restore language preference
  let savedLang = 'en';
  try { savedLang = localStorage.getItem('niwt-imn-lang') || 'en'; } catch (_) {}

  initLoader();
  initNav();
  initSmoothScroll();
  initLangSwitch();
  initMenuFilters();
  initLightbox();
  initReservationForm();
  initReveal();
  initYear();

  // Initial render
  applyLanguage(savedLang);
});
