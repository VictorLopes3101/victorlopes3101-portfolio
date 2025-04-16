// Typed.js
var typed = new Typed('#typed', {
    strings: ['Analista de Dados e Sistemas', 'Dev Fullstack'],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true
  });
  
  // Swiper
  const swiper = new Swiper('.swiper', {
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 1,
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
    spaceBetween: 30,
    effect: 'slide',
  });
  
  // AOS
  AOS.init();
  
  // EmailJS
  (function() {
    emailjs.init("XbA4HQmb7d76wCm9V");
  })();
  
  document.getElementById('contact-form')?.addEventListener('submit', function(event) {
    event.preventDefault();
  
    emailjs.sendForm('service_ptxr6f9', 'template_wtynx9r', this)
      .then(function(response) {
        alert('Mensagem enviada com sucesso!');
      }, function(error) {
        alert('Erro ao enviar. Tente novamente.');
        console.log(error);
      });
  });
  
  // Theme Toggle
  function toggleTheme() {
    const root = document.documentElement;
    const currentBg = getComputedStyle(root).getPropertyValue('--bg-color').trim();
  
    if (currentBg === '#0f172a') {
      root.style.setProperty('--bg-color', '#f8fafc');
      root.style.setProperty('--primary', '#e2e8f0');
      root.style.setProperty('--accent', '#0ea5e9');
      root.style.setProperty('--placeholder', '#fff');
      root.style.setProperty('--text', '#1e293b');
      root.style.setProperty('--muted', '#475569');
    } else {
      root.style.setProperty('--bg-color', '#0f172a');
      root.style.setProperty('--primary', '#1e293b');
      root.style.setProperty('--accent', '#38bdf8');
      root.style.setProperty('--placeholder', '#1e293b');
      root.style.setProperty('--text', '#f1f5f9');
      root.style.setProperty('--muted', '#94a3b8');
    }
  }
  