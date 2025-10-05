/* -----------------------
   Helper & DOM queries
   ----------------------- */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const filters = document.querySelectorAll('.filter');
const projectsGrid = document.getElementById('projectsGrid');
const searchInput = document.getElementById('searchProject');
const viewBtns = document.querySelectorAll('.viewBtn');
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');
const optimizeBtn = document.getElementById('optimizeBtn');
const optResult = document.getElementById('optResult');
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
const lazyImages = document.querySelectorAll('img.lazy');

/* -----------------------
   Mobile nav toggle
   ----------------------- */
mobileMenuBtn && mobileMenuBtn.addEventListener('click', () => {
  // toggle simple mobile menu
  if (!navLinks) return;
  navLinks.style.display = (navLinks.style.display === 'flex') ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.background = 'linear-gradient(180deg, rgba(11,35,64,0.98), rgba(8,24,42,0.98))';
  navLinks.style.padding = '12px';
});

/* -----------------------
   Smooth scrolling for anchor links
   ----------------------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

/* -----------------------
   Filters for projects
   ----------------------- */
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) card.style.display = '';
      else card.style.display = 'none';
    });
  });
});

/* -----------------------
   Search projects (title + desc)
   ----------------------- */
searchInput && searchInput.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  document.querySelectorAll('.project-card').forEach(card => {
    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
    card.style.display = (title.includes(q) || desc.includes(q)) ? '' : 'none';
  });
});

/* -----------------------
   Lazy load images (simple IntersectionObserver)
   ----------------------- */
if ('IntersectionObserver' in window) {
  const imgObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      const src = img.dataset.src;
      if (src) {
        img.src = src;
        img.classList.remove('lazy');
      }
      observer.unobserve(img);
    });
  }, {rootMargin: '100px'});

  document.querySelectorAll('img.lazy').forEach(img => imgObserver.observe(img));
} else {
  // fallback: load all immediately
  document.querySelectorAll('img.lazy').forEach(img => img.src = img.dataset.src);
}

/* -----------------------
   Modal preview for projects
   ----------------------- */
function openProjectModal(imgSrc, title, desc) {
  modalImg.src = imgSrc;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden','false');
}
function closeModal() {
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden','true');
}
document.addEventListener('click', (e) => {
  if (e.target.matches('.viewBtn')) {
    const card = e.target.closest('.project-card');
    const img = card.querySelector('img');
    const title = card.querySelector('h3').textContent;
    const desc = card.querySelector('p').textContent;
    const src = img.dataset.src || img.src;
    openProjectModal(src, title, desc);
  }
});
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

/* -----------------------
   Optimization check (simulated)
   ----------------------- */
optimizeBtn && optimizeBtn.addEventListener('click', () => {
  optResult.textContent = 'Running audit...';
  optResult.style.opacity = '0.9';
  setTimeout(() => {
    const tips = [
      'Minify CSS & JS files',
      'Enable gzip or Brotli compression',
      'Lazy-load offscreen images',
      'Combine small assets to reduce HTTP requests',
      'Use caching headers & CDN for static assets'
    ];
    optResult.innerHTML = '<ul>' + tips.map(t => `<li>${t}</li>`).join('') + '</ul>';
  }, 900);
});

/* -----------------------
   Contact form validation (client-side)
   ----------------------- */
contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cname').value.trim();
  const email = document.getElementById('cemail').value.trim();
  const msg = document.getElementById('cmsg').value.trim();
  if (!name || !email || !msg) {
    formMsg.textContent = 'Please fill all fields.';
    formMsg.style.color = 'crimson';
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    formMsg.textContent = 'Please enter a valid email address.';
    formMsg.style.color = 'crimson';
    return;
  }
  formMsg.textContent = 'Thank you! Your message was sent (demo).';
  formMsg.style.color = 'green';
  contactForm.reset();
  setTimeout(()=> formMsg.textContent = '', 4000);
});

/* -----------------------
   Theme toggle (persist in localStorage)
   ----------------------- */
(function themeInit(){
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const saved = localStorage.getItem('site-theme');
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.style.setProperty('--navy', '#061226');
    document.body.classList.add('dark-mode'); // optional styling if you add dark CSS
  }
})();
