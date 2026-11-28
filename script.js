/**
 * PORTFOLIO KOSMIK - INTERACTIVE SCRIPTS
 * Owner: Revanda Agastar Wijaya
 * Theme: Dark Mode Space / Galaxy
 */

document.addEventListener('DOMContentLoaded', () => {
  initSpaceCanvas();
  initTypingEffect();
  initNavbarScroll();
  initMobileMenu();
  initContactForm();
  initBackToTop();
  initCardTilt();
});

/* ==========================================================================
   1. CANVAS STARFIELD & SHOOTING STARS SIMULATION
   ========================================================================== */
function initSpaceCanvas() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let stars = [];
  let shootingStars = [];
  const STAR_COUNT = 220;

  const mouse = {
    x: -1000, y: -1000,
    targetX: -1000, targetY: -1000,
  };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', () => { resize(); createStars(); });
  window.addEventListener('mousemove', (e) => { mouse.targetX = e.clientX; mouse.targetY = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.targetX = -1000; mouse.targetY = -1000; });

  class Star {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 1.8 + 0.4;
      this.baseAlpha = Math.random() * 0.7 + 0.3;
      this.alpha = this.baseAlpha;
      this.twinkleSpeed = Math.random() * 0.02 + 0.005;
      this.twinkleDir = Math.random() > 0.5 ? 1 : -1;
      this.colorType = Math.random();
      this.depth = Math.random() * 2 + 0.5;
    }
    update() {
      this.alpha += this.twinkleSpeed * this.twinkleDir;
      if (this.alpha >= 1) { this.alpha = 1; this.twinkleDir = -1; }
      else if (this.alpha <= 0.2) { this.alpha = 0.2; this.twinkleDir = 1; }
      const offsetX = ((mouse.x - width / 2) * 0.015) / this.depth;
      const offsetY = ((mouse.y - height / 2) * 0.015) / this.depth;
      this.currentX = this.x - offsetX;
      this.currentY = this.y - offsetY;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      if (this.colorType > 0.85) {
        ctx.fillStyle = '#38bdf8'; ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 6;
      } else if (this.colorType > 0.7) {
        ctx.fillStyle = '#a78bfa'; ctx.shadowColor = '#a78bfa'; ctx.shadowBlur = 4;
      } else {
        ctx.fillStyle = '#ffffff'; ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 2;
      }
      ctx.beginPath();
      ctx.arc(this.currentX, this.currentY, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  class ShootingStar {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * width * 0.8;
      this.y = Math.random() * (height * 0.4);
      this.length = Math.random() * 90 + 70;
      this.speed = Math.random() * 9 + 8;
      this.angle = (Math.PI / 180) * (Math.random() * 20 + 35);
      this.dx = Math.cos(this.angle) * this.speed;
      this.dy = Math.sin(this.angle) * this.speed;
      this.opacity = 1;
      this.active = true;
    }
    update() {
      if (!this.active) return;
      this.x += this.dx; this.y += this.dy; this.opacity -= 0.015;
      if (this.opacity <= 0 || this.x > width || this.y > height) this.active = false;
    }
    draw() {
      if (!this.active || this.opacity <= 0) return;
      const tailX = this.x - (Math.cos(this.angle) * this.length);
      const tailY = this.y - (Math.sin(this.angle) * this.length);
      const grad = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
      grad.addColorStop(0.3, `rgba(56, 189, 248, ${this.opacity * 0.9})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.save();
      ctx.strokeStyle = grad; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(tailX, tailY); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(this.x, this.y, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) stars.push(new Star());
  }

  function maybeSpawnShootingStar() {
    if (Math.random() < 0.015 && shootingStars.length < 3) shootingStars.push(new ShootingStar());
  }

  function drawConstellationLines() {
    if (mouse.x < 0 || mouse.y < 0) return;
    const maxDist = 110;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const dist = Math.hypot(s.currentX - mouse.x, s.currentY - mouse.y);
      if (dist < maxDist) {
        const lineAlpha = (1 - dist / maxDist) * 0.45;
        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(s.currentX, s.currentY); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        ctx.restore();
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    mouse.x += (mouse.targetX - mouse.x) * 0.08;
    mouse.y += (mouse.targetY - mouse.y) * 0.08;
    for (let i = 0; i < stars.length; i++) { stars[i].update(); stars[i].draw(); }
    drawConstellationLines();
    maybeSpawnShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      shootingStars[i].update(); shootingStars[i].draw();
      if (!shootingStars[i].active) shootingStars.splice(i, 1);
    }
    requestAnimationFrame(animate);
  }

  resize(); createStars(); animate();
}

/* ==========================================================================
   2. HERO TYPING TEXT — Fullstack Web Developer focus
   ========================================================================== */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = [
    'Fullstack Web Developer',
    'Next.js & React Builder',
    'Backend API Engineer',
    'TypeScript Enthusiast',
    'Problem Solver & Fast Learner'
  ];

  let roleIndex = 0, charIndex = 0, isDeleting = false, typingDelay = 120;

  function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--; typingDelay = 55;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++; typingDelay = 125;
    }
    if (!isDeleting && charIndex === currentRole.length) {
      typingDelay = 1800; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; typingDelay = 400;
    }
    setTimeout(type, typingDelay);
  }
  type();
}

/* ==========================================================================
   3. NAVBAR SCROLLSPY
   ========================================================================== */
function initNavbarScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.floating-navbar .nav-link, .mobile-nav-panel .nav-link');
  function updateActiveLink() {
    const scrollY = window.pageYOffset;
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 140;
      const sectionId = current.getAttribute('id');
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${sectionId}`) link.classList.add('active');
          else link.classList.remove('active');
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink);
}

/* ==========================================================================
   4. MOBILE MENU
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobilePanel = document.getElementById('mobile-nav-panel');
  const mobileLinks = document.querySelectorAll('.mobile-nav-panel a');
  if (!toggleBtn || !mobilePanel) return;
  toggleBtn.addEventListener('click', (e) => { e.stopPropagation(); mobilePanel.classList.toggle('open'); });
  mobileLinks.forEach(link => { link.addEventListener('click', () => mobilePanel.classList.remove('open')); });
  document.addEventListener('click', (e) => {
    if (!mobilePanel.contains(e.target) && !toggleBtn.contains(e.target)) mobilePanel.classList.remove('open');
  });
}

/* ==========================================================================
   5. PROJECT DETAIL MODAL SYSTEM
   ========================================================================== */
const projectData = {
  'harvest-studio': {
    title: 'Harvest Studio',
    subtitle: 'Photography & Videography Booking Platform',
    type: 'Fullstack Web Application',
    typeColor: 'amber',
    image: 'assets/images/project-1.png',
    description: 'Platform web fullstack untuk studio foto & videografi dengan tema <strong style="color:#fbbf24">Dark Luxury</strong>. Dirancang secara end-to-end mulai dari antarmuka pengguna hingga API backend dan database. Aplikasi ini menyediakan pengalaman reservasi studio yang modern, elegan, dan fungsional bagi pelanggan maupun admin studio.',
    features: [
      { icon: '📦', label: 'Katalog Paket', desc: 'Filter & perbandingan paket (hingga 3 paket secara side-by-side) dengan detail harga, layanan, dan benefit.' },
      { icon: '🖼️', label: 'Galeri Portofolio Interaktif', desc: 'Galeri foto hasil karya studio dengan fitur lightbox untuk melihat preview resolusi tinggi.' },
      { icon: '✨', label: 'Edit & Cetak Foto', desc: 'Layanan edit dan cetak foto dengan Before/After slider interaktif untuk melihat perbedaan hasil editing.' },
      { icon: '📅', label: 'Sistem Reservasi 4 Langkah', desc: 'Alur booking terstruktur dengan pengecekan ketersediaan slot secara real-time dan mekanisme anti-double booking.' },
      { icon: '📄', label: 'Pelacakan Status & Invoice', desc: 'Pelanggan dapat melacak status reservasi dan mencetak invoice langsung dari dashboard.' },
      { icon: '🔧', label: 'Panel Admin Lengkap', desc: 'Dashboard admin untuk mengelola paket, galeri, jadwal, reservasi masuk, dan data pelanggan.' },
    ],
    techStack: [
      { name: 'Next.js 16', category: 'Frontend Framework', color: 'sky' },
      { name: 'React 19', category: 'UI Library', color: 'sky' },
      { name: 'TypeScript', category: 'Language', color: 'blue' },
      { name: 'Tailwind CSS v4', category: 'Styling', color: 'cyan' },
      { name: 'Express.js', category: 'Backend Framework', color: 'indigo' },
      { name: 'Prisma ORM', category: 'Database ORM', color: 'indigo' },
      { name: 'SQLite', category: 'Database', color: 'purple' },
      { name: 'JWT Auth', category: 'Authentication', color: 'amber' },
      { name: 'Multer', category: 'File Upload', color: 'amber' },
    ],
  },
  'warungku-pos': {
    title: 'WarungOS',
    subtitle: 'SaaS Kasir & Inventori untuk UMKM Indonesia',
    type: 'SaaS Fullstack Application',
    typeColor: 'emerald',
    image: 'assets/images/project-2.png',
    description: 'Aplikasi web <strong style="color:#34d399">SaaS</strong> untuk membantu pemilik warung kelontong dan UMKM Indonesia mengelola kasir, stok, dan laporan keuangan secara digital. Dibangun dengan arsitektur <strong style="color:#34d399">multi-tenant yang terisolasi ketat</strong> di sisi server, memastikan data setiap tenant aman dan terpisah secara absolut.',
    features: [
      { icon: '🛒', label: 'Kasir Digital (POS)', desc: 'Antarmuka kasir cepat dan intuitif untuk mencatat transaksi penjualan harian.' },
      { icon: '📦', label: 'Manajemen Stok & Inventori', desc: 'Sistem ledger inventori immutable — setiap perubahan stok tercatat sebagai entry baru yang tidak dapat diubah, menjamin integritas data.' },
      { icon: '📊', label: 'Laporan Laba Kotor', desc: 'Laporan keuangan laba kotor berbasis snapshot harga historis, bukan harga saat ini, sehingga akurat secara akuntansi.' },
      { icon: '⬇️', label: 'Ekspor CSV', desc: 'Ekspor data transaksi dan laporan ke format CSV untuk analisis lebih lanjut di spreadsheet.' },
      { icon: '🏢', label: 'Arsitektur Multi-Tenant', desc: 'Isolasi data ketat di sisi server — setiap warung/toko memiliki tenant terpisah dengan keamanan berlapis.' },
      { icon: '🧪', label: '38 Automated Test Cases', desc: 'Didukung oleh 38 automated test cases yang memvalidasi logika bisnis, API endpoint, dan integrasi database.' },
      { icon: '🎨', label: 'Desain Glassmorphism Custom', desc: 'Antarmuka modern dengan efek glassmorphism yang memberikan tampilan premium dan mudah digunakan.' },
    ],
    techStack: [
      { name: 'Next.js', category: 'Fullstack Framework', color: 'sky' },
      { name: 'React', category: 'UI Library', color: 'sky' },
      { name: 'TypeScript', category: 'Language', color: 'blue' },
      { name: 'Tailwind CSS', category: 'Styling', color: 'cyan' },
      { name: 'Prisma', category: 'Database ORM', color: 'indigo' },
      { name: 'PostgreSQL', category: 'Database', color: 'indigo' },
      { name: 'JWT', category: 'Authentication', color: 'amber' },
      { name: 'Docker', category: 'Containerization', color: 'purple' },
    ],
  }
};

// Color mapping for dynamic styles (Tailwind CDN can't detect interpolated classes)
const COLOR_MAP = {
  sky:     { text: '#38bdf8', bg: 'rgba(8,47,73,0.6)',   border: 'rgba(56,189,248,0.3)' },
  blue:    { text: '#60a5fa', bg: 'rgba(23,37,84,0.6)',   border: 'rgba(96,165,250,0.3)' },
  cyan:    { text: '#22d3ee', bg: 'rgba(8,51,68,0.6)',    border: 'rgba(34,211,238,0.3)' },
  indigo:  { text: '#818cf8', bg: 'rgba(30,27,75,0.6)',   border: 'rgba(129,140,248,0.3)' },
  purple:  { text: '#c084fc', bg: 'rgba(46,16,101,0.6)',  border: 'rgba(192,132,252,0.3)' },
  amber:   { text: '#fbbf24', bg: 'rgba(69,26,3,0.6)',    border: 'rgba(251,191,36,0.3)' },
  emerald: { text: '#34d399', bg: 'rgba(6,78,59,0.6)',    border: 'rgba(52,211,153,0.3)' },
};

function openProjectModal(projectId) {
  const data = projectData[projectId];
  if (!data) return;

  const modal = document.getElementById('project-modal');
  const body = document.getElementById('modal-body');
  const typeC = COLOR_MAP[data.typeColor] || COLOR_MAP.sky;

  // Build feature list
  const featuresHTML = data.features.map(f => `
    <div class="modal-feature-item">
      <div class="modal-feature-icon" style="background:${typeC.bg}; border:1px solid ${typeC.border}; color:${typeC.text}">${f.icon}</div>
      <div>
        <div class="text-sm font-semibold text-white">${f.label}</div>
        <div class="text-xs text-slate-400 leading-relaxed">${f.desc}</div>
      </div>
    </div>
  `).join('');

  // Build tech stack badges
  const techHTML = data.techStack.map(t => {
    const tc = COLOR_MAP[t.color] || COLOR_MAP.sky;
    return `
    <div class="flex items-center gap-2 px-3 py-2 rounded-lg" style="background:rgba(30,41,59,0.6); border:1px solid rgba(51,65,85,0.6)">
      <span class="text-xs font-bold" style="color:${tc.text}">${t.name}</span>
      <span class="text-slate-500" style="font-size:10px">${t.category}</span>
    </div>`;
  }).join('');

  body.innerHTML = `
    <!-- Header Image -->
    <div class="relative overflow-hidden rounded-t-[24px] bg-slate-900 border-b border-slate-800" style="aspect-ratio:16/10">
      <img src="${data.image}" alt="${data.title}" class="w-full h-full object-cover object-top" />
      <div class="absolute inset-0" style="background:linear-gradient(to top, rgba(8,14,29,0.98) 0%, rgba(8,14,29,0.72) 40%, rgba(8,14,29,0.15) 75%, transparent 100%)"></div>
      <div class="absolute bottom-5 left-6 right-16">
        <div class="inline-block px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider mb-2" style="background:${typeC.bg}; border:1px solid ${typeC.border}; color:${typeC.text}">
          ${data.type}
        </div>
        <h2 class="text-2xl md:text-3xl font-heading font-bold text-white leading-tight">${data.title}</h2>
        <p class="text-sm text-slate-300 mt-1">${data.subtitle}</p>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6 md:p-8 space-y-8">

      <!-- Description -->
      <div>
        <h3 class="text-sm font-mono uppercase tracking-widest text-sky-400 mb-3">Deskripsi Proyek</h3>
        <p class="text-slate-300 text-sm md:text-base leading-relaxed">${data.description}</p>
      </div>

      <!-- Features -->
      <div>
        <h3 class="text-sm font-mono uppercase tracking-widest text-sky-400 mb-3">Fitur Utama</h3>
        <div class="space-y-0">${featuresHTML}</div>
      </div>

      <!-- Tech Stack -->
      <div>
        <h3 class="text-sm font-mono uppercase tracking-widest text-sky-400 mb-3">Tech Stack</h3>
        <div class="flex flex-wrap gap-2">${techHTML}</div>
      </div>

    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal(event) {
  // If called from overlay click, only close if clicking the overlay itself
  if (event && event.target !== event.currentTarget) return;

  const modal = document.getElementById('project-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('project-modal');
    if (modal && modal.classList.contains('open')) {
      closeProjectModal();
    }
  }
});

/* ==========================================================================
   6. CONTACT FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('cosmic-contact-form');
  const toast = document.getElementById('cosmic-toast');
  const submitBtn = document.getElementById('btn-submit-message');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name')?.value.trim();
    const email = document.getElementById('form-email')?.value.trim();
    const message = document.getElementById('form-message')?.value.trim();
    if (!name || !email || !message) { alert('Harap isi semua kolom wajib!'); return; }

    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg> Mengirim...
    `;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      form.reset();
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4500);
      }
    }, 1200);
  });
}

/* ==========================================================================
   7. BACK TO TOP
   ========================================================================== */
function initBackToTop() {
  const topBtn = document.getElementById('back-to-top-btn');
  if (!topBtn) return;
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 380) topBtn.classList.add('show');
    else topBtn.classList.remove('show');
  });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ==========================================================================
   8. CARD 3D TILT EFFECT
   ========================================================================== */
function initCardTilt() {
  const tiltCards = document.querySelectorAll('.tilt-card');
  if (!tiltCards.length) return;
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
  });
}