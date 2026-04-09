const toast = document.getElementById("toast");
const pixKey = document.getElementById("pixKey");
const copyPixButton = document.getElementById("copyPix");
const sharePageButton = document.getElementById("sharePage");

function showToast(message) {
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

async function copyPix() {
  const key = pixKey?.dataset.pix?.trim();

  if (!key || key === "SUA_CHAVE_PIX_AQUI") {
    showToast("Substitua a chave PIX no arquivo HTML para ativar a cópia.");
    return;
  }

  try {
    await navigator.clipboard.writeText(key);
    showToast("Chave PIX copiada.");
  } catch {
    showToast("Não foi possível copiar automaticamente.");
  }
}

async function sharePage(event) {
  event.preventDefault();

  const shareData = {
    title: document.title,
    text: "Conheça a campanha do Victor para estudar em Portugal.",
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch {
      showToast("Compartilhamento cancelado.");
      return;
    }
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Link da página copiado.");
  } catch {
    showToast("Abra o navegador para compartilhar esta página.");
  }
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -10% 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));
}

copyPixButton?.addEventListener("click", copyPix);
sharePageButton?.addEventListener("click", sharePage);
setupRevealAnimations();
