const toast = document.getElementById("toast");
const pixKey = document.getElementById("pixKey");
const copyPixButton = document.getElementById("copyPix");
const sharePageButton = document.getElementById("sharePage");
const progressCard = document.querySelector(".progress-card");
const campaignPercent = document.getElementById("campaignPercent");
const campaignRaised = document.getElementById("campaignRaised");
const campaignGoal = document.getElementById("campaignGoal");
const campaignBar = document.getElementById("campaignBar");
const progressTrack = document.querySelector(".progress-track");

function formatCurrencyBRL(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

function setupCampaignProgress() {
  if (!progressCard) {
    return;
  }

  const goal = Number(progressCard.dataset.goal);
  const current = Number(progressCard.dataset.current);

  if (
    !Number.isFinite(goal) ||
    !Number.isFinite(current) ||
    goal <= 0 ||
    current < 0
  ) {
    return;
  }

  const progress = Math.min((current / goal) * 100, 100);
  const roundedProgress = Math.round(progress);

  if (campaignPercent) {
    campaignPercent.textContent = `${roundedProgress}%`;
  }

  if (campaignRaised) {
    campaignRaised.textContent = `${formatCurrencyBRL(current)} arrecadado`;
  }

  if (campaignGoal) {
    campaignGoal.textContent = `Meta: ${formatCurrencyBRL(goal)}`;
  }

  if (campaignBar) {
    campaignBar.style.width = `${progress}%`;
  }

  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(roundedProgress));
    progressTrack.setAttribute(
      "aria-valuetext",
      `${roundedProgress}% da meta alcançada`,
    );
  }
}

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
setupCampaignProgress();
setupRevealAnimations();
