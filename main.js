// Typed.js
new Typed("#typed", {
  strings: [
    "☕ Movido a Café e Código",
    "🚀 Dev Full Stack (ênfase em Back-end)",
    "📊 Analista de Dados",
    "🤖 Automação e IA",
    "⚡ Python • Node.js • SQL",
    "💡 Construindo SaaS do Zero",
  ],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true,
  showCursor: true,
  cursorChar: "|",
});

// EmailJS
(function () {
  emailjs.init("ixTztQesUvjXvuCqA");
})();

document
  .getElementById("contact-form")
  ?.addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = 'Enviando... <i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;

    const formData = {
      user_name: this.user_name.value,
      user_email: this.user_email.value,
      message: this.message.value,
    };

    emailjs
      .send("service_zvf7f9f", "template_wtynx9r", formData)
      .then(
        function () {
          alert("Mensagem enviada com sucesso!");
          e.target.reset();
        },
        function (error) {
          console.error("EmailJS error:", error);
          alert("Erro ao enviar: " + (error.text || "verifique o console"));
        },
      )
      .finally(function () {
        btn.innerHTML = original;
        btn.disabled = false;
      });
  });

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;
const icon = themeToggle?.querySelector("i");

function setTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  if (icon) {
    icon.className = theme === "dark" ? "fas fa-moon" : "fas fa-sun";
  }
}

const saved = localStorage.getItem("theme");
if (saved) {
  setTheme(saved);
} else {
  setTheme("dark");
}

themeToggle?.addEventListener("click", function () {
  const current = html.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", function () {
  nav?.classList.toggle("active");
  this.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav?.classList.remove("active");
    menuToggle?.classList.remove("active");
  });
});

// Scroll Reveal
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);

document.querySelectorAll("[data-reveal]").forEach(function (el) {
  observer.observe(el);
});
