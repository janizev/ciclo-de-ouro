/* ===================================================
   CICLO DE OURO - JAVASCRIPT APPLICATION LOGIC
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Initialize Canvas Background Particles
  initParticles();

  // Initialize FAQ Accordion
  initFaqAccordion();

  // Initialize Mobile Menu
  initMobileMenu();

  // Initialize Scroll Behavior
  initScrollEffects();

  // Initialize Free Mentorship Booking Form with WhatsApp Forwarding
  initMentorshipForm();
});

/* ==================== 1. PARTICLES CANVAS ==================== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = (Math.random() - 0.5) * 0.35;
      this.opacity = Math.random() * 0.5 + 0.15;
      this.color = Math.random() > 0.4 ? '#D4AF37' : '#F7E7A9';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > width) this.speedX *= -1;
      if (this.y < 0 || this.y > height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
    }
  }

  const particleCount = Math.min(Math.floor(window.innerWidth / 22), 45);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==================== 2. FAQ ACCORDION ==================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const toggleBtn = item.querySelector('.faq-toggle');
    const content = item.querySelector('.faq-content');

    if (!toggleBtn || !content) return;

    toggleBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.faq-content');
        if (otherContent) otherContent.style.maxHeight = '0px';
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/* ==================== 3. 1ª MENTORIA GRATUITA & WHATSAPP CAPTURE ==================== */
function initMentorshipForm() {
  const form = document.getElementById('form-agendamento');
  const dateInput = document.getElementById('lead-data');
  const phoneInput = document.getElementById('lead-telefone');

  if (!form) return;

  // Set minimum date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  // Simple auto-formatting for Brazilian phone numbers
  if (phoneInput) {
    phoneInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 11) v = v.substring(0, 11);
      if (v.length > 10) {
        e.target.value = `(${v.substring(0, 2)}) ${v.substring(2, 7)}-${v.substring(7, 11)}`;
      } else if (v.length > 6) {
        e.target.value = `(${v.substring(0, 2)}) ${v.substring(2, 6)}-${v.substring(6, 10)}`;
      } else if (v.length > 2) {
        e.target.value = `(${v.substring(0, 2)}) ${v.substring(2)}`;
      } else {
        e.target.value = v;
      }
    });
  }

  // Handle Form Submission
  form.addEventListener('submit', e => {
    e.preventDefault();

    const nome = document.getElementById('lead-nome')?.value.trim() || 'Não informado';
    const telefone = document.getElementById('lead-telefone')?.value.trim() || 'Não informado';
    const dataRaw = document.getElementById('lead-data')?.value || '';
    const horario = document.getElementById('lead-horario')?.value || 'A definir';
    const experiencia = document.getElementById('lead-experiencia')?.value || 'Iniciante do zero';

    // Format date nicely to Brazilian format DD/MM/YYYY
    let dataFormatada = dataRaw;
    if (dataRaw.includes('-')) {
      const parts = dataRaw.split('-');
      dataFormatada = `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    // Target WhatsApp Number provided by user
    const targetWhatsApp = '5564993188157';

    // Build the professional WhatsApp message payload
    const message = 
`👑 *AGENDAMENTO DA 1ª MENTORIA GRATUITA - CICLO DE OURO* 👑
━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Nome:* ${nome}
📱 *WhatsApp:* ${telefone}
📅 *Data Escolhida:* ${dataFormatada}
⏰ *Horário Preferido:* ${horario}
📊 *Nível no Mercado:* ${experiencia}
━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 *Objetivo:* Gostaria de confirmar o agendamento da minha 1ª mentoria gratuita individual para entender como funciona a IA de fechamento positivo em Dólar e alinhar minhas metas com a equipe do Ciclo de Ouro!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${targetWhatsApp}?text=${encodedMessage}`;

    // Open WhatsApp directly in a new tab/window
    window.open(whatsappUrl, '_blank');

    // Show temporary user-friendly visual confirmation
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<i data-lucide="check" class="w-5 h-5 text-black"></i> <span>Agendamento Confirmado! Abrindo seu WhatsApp...</span>`;
      submitBtn.classList.add('bg-emerald-400');
      if (window.lucide) window.lucide.createIcons();

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('bg-emerald-400');
        if (window.lucide) window.lucide.createIcons();
      }, 4000);
    }
  });
}

/* ==================== 4. MOBILE MENU ==================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  if (!menuBtn || !menu) return;

  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  // Close mobile menu when clicking internal links
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  });
}

/* ==================== 5. SCROLL EFFECTS ==================== */
function initScrollEffects() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-brand-dark/95', 'shadow-lg', 'shadow-black/50');
      header.classList.remove('bg-brand-dark/85');
    } else {
      header.classList.remove('bg-brand-dark/95', 'shadow-lg', 'shadow-black/50');
      header.classList.add('bg-brand-dark/85');
    }
  });
}
