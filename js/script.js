/* ==========================================================================
   HORIZON ESTATES — SCRIPT
   Organized into small, reusable functions, each owning one feature.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursorGlow();
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initHeroParticles();
  initTypingAnimation();
  initRipple();
  initSmoothAnchors();
  initBackToTop();

  renderProperties();
  initPropertyFilter();
  initFavorites();

  renderGallery();
  renderAgents();
  renderTestimonials();

  initScrollReveal();
  initCounters();
  initContactForm();
  initNewsletterForm();
  renderFooterLinks();

  document.getElementById('year').textContent = new Date().getFullYear();
});

/* ---------------------------------------------------------------------- */
/* Loading Screen                                                          */
/* ---------------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 500);
  });
  // fallback in case 'load' already fired
  setTimeout(() => loader.classList.add('hide'), 2500);
}

/* ---------------------------------------------------------------------- */
/* Cursor Glow (desktop only)                                              */
/* ---------------------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
    glow.classList.add('active');
  });
  document.addEventListener('mouseleave', () => glow.classList.remove('active'));
}

/* ---------------------------------------------------------------------- */
/* Scroll Progress Bar                                                     */
/* ---------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${(scrollTop / height) * 100}%`;
  }, { passive: true });
}

/* ---------------------------------------------------------------------- */
/* Sticky Navbar + active link highlighting                                */
/* ---------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  const sections = [...links].map(l => document.querySelector(l.getAttribute('href')));

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    let current = sections[0];
    sections.forEach(sec => {
      if (sec && window.scrollY >= sec.offsetTop - 140) current = sec;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current?.id}`));
  }, { passive: true });
}

/* ---------------------------------------------------------------------- */
/* Mobile Menu                                                             */
/* ---------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    menu.classList.toggle('open');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    menu.classList.remove('open');
  }));
}

/* ---------------------------------------------------------------------- */
/* Hero Floating Particles                                                 */
/* ---------------------------------------------------------------------- */
function initHeroParticles() {
  const wrap = document.getElementById('heroParticles');
  const count = window.innerWidth < 640 ? 18 : 34;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    const size = Math.random() * 3 + 1.5;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 10 + 10}s`;
    p.style.animationDelay = `${Math.random() * 12}s`;
    wrap.appendChild(p);
  }
}

/* ---------------------------------------------------------------------- */
/* Hero Typing Animation                                                   */
/* ---------------------------------------------------------------------- */
function initTypingAnimation() {
  const el = document.getElementById('typingText');
  const words = ['Modern Living', 'Coastal Escapes', 'City Penthouses', 'Timeless Estates'];
  let wordIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const word = words[wordIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        deleting = true;
        return setTimeout(tick, 1600);
      }
    } else {
      charIndex--;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 45 : 85);
  }
  tick();
}

/* ---------------------------------------------------------------------- */
/* Ripple Effect on buttons                                                */
/* ---------------------------------------------------------------------- */
function initRipple() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.ripple');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const circle = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    circle.className = 'ripple-effect';
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  });
}

/* ---------------------------------------------------------------------- */
/* Smooth anchor scrolling (accounts for fixed navbar)                     */
/* ---------------------------------------------------------------------- */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 88, behavior: 'smooth' });
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Back To Top                                                             */
/* ---------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 600), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------------------------------------------------------------------- */
/* Data                                                                    */
/* ---------------------------------------------------------------------- */
const PROPERTIES = [
  { id: 1, name: 'Villa Serenity', loc: 'Malibu, California', price: '$4,250,000', beds: 5, baths: 6, garage: 3, area: '6,200 sqft', type: 'villa', img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=900&auto=format&fit=crop' },
  { id: 2, name: 'The Meridian', loc: 'Manhattan, New York', price: '$2,890,000', beds: 3, baths: 3, garage: 1, area: '2,400 sqft', type: 'apartment', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=900&auto=format&fit=crop' },
  { id: 3, name: 'Azure Bay House', loc: 'Miami, Florida', price: '$3,675,000', beds: 4, baths: 5, garage: 2, area: '4,800 sqft', type: 'beach', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop' },
  { id: 4, name: 'Horizon Tower Suite', loc: 'Chicago, Illinois', price: '$1,950,000', beds: 2, baths: 2, garage: 1, area: '1,850 sqft', type: 'apartment', img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=900&auto=format&fit=crop' },
  { id: 5, name: 'Cedar Ridge Estate', loc: 'Aspen, Colorado', price: '$6,120,000', beds: 6, baths: 7, garage: 4, area: '8,100 sqft', type: 'villa', img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=900&auto=format&fit=crop' },
  { id: 6, name: 'Lumen Business Center', loc: 'Austin, Texas', price: '$8,400,000', beds: 0, baths: 8, garage: 12, area: '18,500 sqft', type: 'commercial', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop' },
  { id: 7, name: 'Palm Cove Villa', loc: 'Naples, Florida', price: '$5,300,000', beds: 5, baths: 6, garage: 3, area: '5,900 sqft', type: 'beach', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=900&auto=format&fit=crop' },
  { id: 8, name: 'The Sterling', loc: 'San Francisco, California', price: '$2,150,000', beds: 3, baths: 2, garage: 1, area: '2,050 sqft', type: 'apartment', img: 'https://images.unsplash.com/photo-1567684014761-b65e2e59b9eb?q=80&w=900&auto=format&fit=crop' },
  { id: 9, name: 'Oakwood Corporate Plaza', loc: 'Seattle, Washington', price: '$11,750,000', beds: 0, baths: 10, garage: 20, area: '24,000 sqft', type: 'commercial', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=900&auto=format&fit=crop' },
];

const AGENTS = [
  { name: 'Sofia Marchetti', role: 'Senior Broker', phone: '+1 (212) 555-0110', email: 'sofia@horizonestates.com', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=500&auto=format&fit=crop' },
  { name: 'Daniel Okafor', role: 'Luxury Specialist', phone: '+1 (212) 555-0133', email: 'daniel@horizonestates.com', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500&auto=format&fit=crop' },
  { name: 'Elena Petrova', role: 'Investment Advisor', phone: '+1 (212) 555-0157', email: 'elena@horizonestates.com', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop' },
  { name: 'Marcus Chen', role: 'Commercial Lead', phone: '+1 (212) 555-0176', email: 'marcus@horizonestates.com', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop' },
];

const TESTIMONIALS = [
  { quote: 'Horizon Estates found us a home we didn\u2019t know we were looking for. The whole process felt effortless, from first viewing to closing.', name: 'Rachel Adams', role: 'Homeowner, Malibu', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop' },
  { quote: 'Professional, patient and genuinely invested in getting the right outcome, not just the fastest one. I\u2019d work with them again in a heartbeat.', name: 'James Whitfield', role: 'Investor, New York', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
  { quote: 'They negotiated better terms than we expected and handled every legal detail. Selling our home has never felt this straightforward.', name: 'Priya Nair', role: 'Seller, Austin', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop' },
];

/* ---------------------------------------------------------------------- */
/* Render: Property Cards                                                  */
/* ---------------------------------------------------------------------- */
function renderProperties() {
  const grid = document.getElementById('propertyGrid');
  grid.innerHTML = PROPERTIES.map(p => `
    <article class="property-card reveal-target" data-type="${p.type}">
      <div class="property-media">
        <img src="${p.img}" alt="${p.name} in ${p.loc}" loading="lazy">
        <span class="badge-luxury">Luxury</span>
        <button class="fav-btn" aria-label="Save to favorites" data-id="${p.id}"><i class="fa-regular fa-heart"></i></button>
      </div>
      <div class="property-body">
        <p class="property-price">${p.price}</p>
        <h3 class="property-name">${p.name}</h3>
        <p class="property-loc"><i class="fa-solid fa-location-dot"></i> ${p.loc}</p>
        <div class="property-stats">
          ${p.beds ? `<span><i class="fa-solid fa-bed"></i> ${p.beds} Beds</span>` : ''}
          <span><i class="fa-solid fa-bath"></i> ${p.baths} Baths</span>
          <span><i class="fa-solid fa-warehouse"></i> ${p.garage} Garage</span>
          <span><i class="fa-solid fa-ruler-combined"></i> ${p.area}</span>
        </div>
        <a href="#contact" class="view-details">View Details <i class="fa-solid fa-arrow-right"></i></a>
      </div>
    </article>
  `).join('');
}

/* ---------------------------------------------------------------------- */
/* Property Filter                                                         */
/* ---------------------------------------------------------------------- */
function initPropertyFilter() {
  const bar = document.getElementById('filterBar');
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.property-card').forEach(card => {
      const match = filter === 'all' || card.dataset.type === filter;
      card.classList.toggle('filtered-out', !match);
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Favorite Heart Toggle                                                   */
/* ---------------------------------------------------------------------- */
function initFavorites() {
  document.getElementById('propertyGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('.fav-btn');
    if (!btn) return;
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    icon.classList.toggle('fa-regular');
    icon.classList.toggle('fa-solid');
  });
}

/* ---------------------------------------------------------------------- */
/* Render: Masonry Gallery                                                 */
/* ---------------------------------------------------------------------- */
function renderGallery() {
  const items = [
    { label: 'Luxury Villas', img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=700&auto=format&fit=crop' },
    { label: 'Apartments', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=700&auto=format&fit=crop' },
    { label: 'Commercial', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=700&auto=format&fit=crop' },
    { label: 'Beach Houses', img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=700&auto=format&fit=crop' },
    { label: 'Mountain Houses', img: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=700&auto=format&fit=crop' },
    { label: 'Interior Design', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=700&auto=format&fit=crop' },
    { label: 'City Views', img: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=700&auto=format&fit=crop' },
    { label: 'Modern Villas', img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=700&auto=format&fit=crop' },
  ];
  document.getElementById('masonryGrid').innerHTML = items.map(it => `
    <div class="masonry-item reveal-target">
      <img src="${it.img}" alt="${it.label}" loading="lazy">
      <div class="masonry-overlay"><span>${it.label}</span></div>
    </div>
  `).join('');
}

/* ---------------------------------------------------------------------- */
/* Render: Agents                                                          */
/* ---------------------------------------------------------------------- */
function renderAgents() {
  document.getElementById('agentsGrid').innerHTML = AGENTS.map(a => `
    <div class="agent-card reveal-target">
      <div class="agent-photo"><img src="${a.img}" alt="${a.name}, ${a.role}" loading="lazy"></div>
      <div class="agent-body">
        <h3>${a.name}</h3>
        <p class="agent-role">${a.role}</p>
        <p class="agent-contact"><i class="fa-solid fa-phone"></i> ${a.phone}</p>
        <p class="agent-contact"><i class="fa-solid fa-envelope"></i> ${a.email}</p>
        <div class="agent-social">
          <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
        </div>
      </div>
    </div>
  `).join('');
}

/* ---------------------------------------------------------------------- */
/* Render + Control: Testimonials Slider                                   */
/* ---------------------------------------------------------------------- */
function renderTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');

  track.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-slide ${i === 0 ? 'active' : ''}">
      <div class="testimonial-stars">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
      <p class="testimonial-quote">&ldquo;${t.quote}&rdquo;</p>
      <div class="testimonial-author">
        <img src="${t.img}" alt="${t.name}" loading="lazy">
        <div><strong>${t.name}</strong><span>${t.role}</span></div>
      </div>
    </div>
  `).join('');

  dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `<button aria-label="Go to testimonial ${i + 1}" class="${i === 0 ? 'active' : ''}"></button>`).join('');

  const slides = track.querySelectorAll('.testimonial-slide');
  const dots = dotsWrap.querySelectorAll('button');
  let current = 0;
  let timer;

  function show(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { show(current + 1); }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(next, 5500);
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); startAuto(); }));

  startAuto();
}

/* ---------------------------------------------------------------------- */
/* Scroll Reveal (IntersectionObserver)                                    */
/* ---------------------------------------------------------------------- */
function initScrollReveal() {
  // tag dynamically-rendered cards with the reveal class used by CSS
  document.querySelectorAll('.reveal-target').forEach(el => {
    if (el.classList.contains('property-card')) return; // already handled via .in-view CSS rule
    if (el.classList.contains('masonry-item')) return;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  const selectors = '.reveal-up, .reveal-left, .reveal-right, .reveal-zoom, .property-card, .masonry-item';
  document.querySelectorAll(selectors).forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------------------- */
/* Animated Counters                                                       */
/* ---------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = target;
  }
  requestAnimationFrame(frame);
}

/* ---------------------------------------------------------------------- */
/* Contact Form Validation                                                 */
/* ---------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('cName');
    const email = document.getElementById('cEmail');
    const phone = document.getElementById('cPhone');
    const message = document.getElementById('cMessage');

    valid = validateField(name, name.value.trim().length > 1) && valid;
    valid = validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) && valid;
    valid = validateField(phone, phone.value.trim().length > 6) && valid;
    valid = validateField(message, message.value.trim().length > 4) && valid;

    if (!valid) {
      success.classList.remove('show');
      return;
    }

    success.classList.add('show');
    form.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  });

  function validateField(field, isValid) {
    const wrap = field.closest('.form-field');
    wrap.classList.toggle('invalid', !isValid);
    return isValid;
  }
}

/* ---------------------------------------------------------------------- */
/* Newsletter Form                                                         */
/* ---------------------------------------------------------------------- */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const btn = form.querySelector('button');
    const icon = btn.querySelector('i');
    icon.classList.remove('fa-arrow-right');
    icon.classList.add('fa-check');
    input.value = '';
    setTimeout(() => { icon.classList.add('fa-arrow-right'); icon.classList.remove('fa-check'); }, 2200);
  });
}

/* ---------------------------------------------------------------------- */
/* Footer: Latest Properties List                                          */
/* ---------------------------------------------------------------------- */
function renderFooterLinks() {
  const list = document.getElementById('footerProperties');
  list.innerHTML = PROPERTIES.slice(0, 5).map(p => `<li><a href="#properties">${p.name}</a></li>`).join('');
}
