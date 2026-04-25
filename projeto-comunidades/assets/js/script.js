document.addEventListener("DOMContentLoaded", () => {
  iniciarHeroCarousel();
  iniciarAnimacoesScroll();
  iniciarHamburger();
  iniciarDarkMode();
});

// ======== Hero Carrossel ========
function iniciarHeroCarousel() {
  const heroImgs = document.querySelectorAll(".hero-carousel .carousel-img");
  if (!heroImgs.length) return;

  let cur = 0;
  heroImgs[cur].classList.add("active");

  const hero = document.querySelector(".hero");

  // Dots indicadores
  const dotsContainer = document.createElement("div");
  dotsContainer.className = "carousel-dots";
  heroImgs.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Imagem " + (i + 1));
    dot.addEventListener("click", () => irParaSlide(i));
    dotsContainer.appendChild(dot);
  });
  hero.appendChild(dotsContainer);

  const dots = dotsContainer.querySelectorAll(".carousel-dot");

  function atualizarDots() {
    dots.forEach((d, i) => d.classList.toggle("active", i === cur));
  }

  function irParaSlide(index) {
    heroImgs[cur].classList.remove("active");
    cur = index;
    heroImgs[cur].classList.add("active");
    atualizarDots();
    resetarInterval();
  }

  let intervalId;

  function next() {
    heroImgs[cur].classList.remove("active");
    cur = (cur + 1) % heroImgs.length;
    heroImgs[cur].classList.add("active");
    atualizarDots();
  }

  function resetarInterval() {
    clearInterval(intervalId);
    intervalId = setInterval(next, 3500);
  }

  resetarInterval();

  if (hero) {
    hero.addEventListener("mouseenter", () => clearInterval(intervalId));
    hero.addEventListener("mouseleave", resetarInterval);
  }

  const btnPrev = document.querySelector(".carousel-btn.prev");
  const btnNext = document.querySelector(".carousel-btn.next");

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      heroImgs[cur].classList.remove("active");
      cur = (cur - 1 + heroImgs.length) % heroImgs.length;
      heroImgs[cur].classList.add("active");
      atualizarDots();
      resetarInterval();
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      next();
      resetarInterval();
    });
  }
}

// ======== Navegar para roteiro ========
function abrirComunidade(id) {
  const rotas = {
    tremembe: "comunidades.html",
    "ilha-do-tanque": "roteiros/ilha-do-tanque.html",
    quilombolas: "roteiros/comunidades-quilombolas.html"
  };
  if (rotas[id]) window.location.href = rotas[id];
}

// ======== Animações de scroll (IntersectionObserver) ========
function iniciarAnimacoesScroll() {
  const elementos = document.querySelectorAll(".fadeUp, .fade-up");
  if (!elementos.length || !("IntersectionObserver" in window)) {
    elementos.forEach(el => el.classList.add("visivel"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visivel");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elementos.forEach((el) => observer.observe(el));
}

// ======== Dark Mode ========
function iniciarDarkMode() {
  const btn = document.getElementById("dark-toggle");
  if (!btn) return;

  const aplicarTema = (escuro) => {
    if (escuro) {
      document.documentElement.setAttribute("data-theme", "dark");
      btn.textContent = "☀️";
      btn.setAttribute("aria-label", "Ativar modo claro");
    } else {
      document.documentElement.removeAttribute("data-theme");
      btn.textContent = "🌙";
      btn.setAttribute("aria-label", "Ativar modo escuro");
    }
  };

  const salvo = localStorage.getItem("tema");
  aplicarTema(salvo === "dark");

  btn.addEventListener("click", () => {
    const escuroAgora = document.documentElement.getAttribute("data-theme") === "dark";
    aplicarTema(!escuroAgora);
    localStorage.setItem("tema", !escuroAgora ? "dark" : "light");
  });
}

// ======== Menu Hambúrguer ========
function iniciarHamburger() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.querySelector("nav ul");

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    navMenu.classList.toggle("aberto");
    hamburger.classList.toggle("ativo");
  });

  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove("aberto");
      hamburger.classList.remove("ativo");
    }
  });

  // Fechar menu ao clicar em um link
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("aberto");
      hamburger.classList.remove("ativo");
    });
  });
}
