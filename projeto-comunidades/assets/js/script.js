document.addEventListener("DOMContentLoaded", () => {
  iniciarHeroCarousel();
});

function iniciarHeroCarousel() {
  const heroImgs = document.querySelectorAll(".hero-carousel .carousel-img");
  if (!heroImgs.length) return;

  let cur = 0;
  heroImgs[cur].classList.add("active");

  const intervalMs = 3500;
  let intervalId = setInterval(next, intervalMs);

  function next() {
    const prev = cur;
    cur = (cur + 1) % heroImgs.length;

    heroImgs[prev].classList.remove("active", "zoom");
    heroImgs[cur].classList.add("active", "zoom");
  }

  // Pausa quando o usuário passa o mouse
  const hero = document.querySelector(".hero");
  hero.addEventListener("mouseenter", () => clearInterval(intervalId));
  hero.addEventListener("mouseleave", () => (intervalId = setInterval(next, intervalMs)));

  // Botões de navegação manual
  const btnPrev = document.querySelector(".carousel-btn.prev");
  const btnNext = document.querySelector(".carousel-btn.next");

  btnPrev.addEventListener("click", () => {
    heroImgs[cur].classList.remove("active", "zoom");
    cur = (cur - 1 + heroImgs.length) % heroImgs.length;
    heroImgs[cur].classList.add("active", "zoom");
  });

  btnNext.addEventListener("click", () => {
    next();
  });

  // Efeito inicial
  heroImgs[0].classList.add("zoom");
}

// ======== Dados dos roteiros ========
const roteiros = {
  "ilha-do-tanque": [
    "assets/img/ilha-do-tanque/1.jpg",
    "assets/img/ilha-do-tanque/2.jpg",
    "assets/img/ilha-do-tanque/3.jpg"
  ],
  "barra-grande": [
    "assets/img/barra-grande/1.jpg",
    "assets/img/barra-grande/2.jpg",
    "assets/img/barra-grande/3.jpg"
  ],
  "campinho": [
    "assets/img/campinho/1.jpg",
    "assets/img/campinho/2.jpg",
    "assets/img/campinho/3.jpg"
  ]
};

let indiceImagem = 0;
let imagensAtuais = [];

function abrirRoteiro(id) {
  imagensAtuais = roteiros[id];
  indiceImagem = 0;
  document.getElementById("imagem-roteiro").src = imagensAtuais[indiceImagem];
  document.getElementById("modal-titulo").textContent = document.querySelector(`.card[data-id="${id}"] h3`).textContent;
  document.getElementById("modal-roteiro").style.display = "flex";
}

function trocarImagem(direcao) {
  indiceImagem += direcao;
  if(indiceImagem < 0) indiceImagem = imagensAtuais.length - 1;
  if(indiceImagem >= imagensAtuais.length) indiceImagem = 0;
  document.getElementById("imagem-roteiro").src = imagensAtuais[indiceImagem];
}

function fecharRoteiro() {
  document.getElementById("modal-roteiro").style.display = "none";
}

document.getElementById("modal-roteiro").addEventListener("click", (e) => {
  if(e.target === document.getElementById("modal-roteiro")) fecharRoteiro();
});

//caubi.js

// Seleciona o botão do menu e o menu
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

// Adiciona um evento de clique ao botão
menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active'); // Alterna a classe "active" no menu
});

// Fecha o menu ao clicar fora dele
document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !menuToggle.contains(event.target)) {
        menu.classList.remove('active'); // Fecha o menu
    }
});

let indiceAtual = 0;

function moverCarrossel(direcao) {
    const carrosselContainer = document.querySelector('.carrossel-container');
    const itens = document.querySelectorAll('.carrossel-item');
    const totalItens = itens.length;

    indiceAtual += direcao;

    if (indiceAtual < 0) {
        indiceAtual = totalItens - 1;
    } else if (indiceAtual >= totalItens) {
        indiceAtual = 0;
    }

    const offset = -indiceAtual * 100;
    carrosselContainer.style.transform = `translateX(${offset}%)`;
}

function iniciarCarrosselAutomatico() {
    setInterval(() => {
        moverCarrossel(1); // Passa para a próxima imagem
    }, 3000); // Intervalo de 3 segundos
}

window.onload = iniciarCarrosselAutomatico;