// ==========================================
// FILA ZERO - Scripts da página
// ==========================================


// ---------- 1. Menu do celular ----------
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

// Fecha o menu quando clicar em algum link
const linksMenu = document.querySelectorAll(".menu-link");

linksMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aberto");

    // Marca o link clicado como ativo
    linksMenu.forEach(function (item) {
      item.classList.remove("ativo");
    });
    link.classList.add("ativo");
  });
});


// ---------- 2. Abas de serviços ----------
const abas = document.querySelectorAll(".aba");
const conteudos = document.querySelectorAll(".aba-conteudo");

abas.forEach(function (aba) {
  aba.addEventListener("click", function () {
    // Tira o "ativo" de todas as abas e conteúdos
    abas.forEach(function (item) {
      item.classList.remove("ativa");
    });
    conteudos.forEach(function (item) {
      item.classList.remove("ativo");
    });

    // Ativa a aba clicada e o conteúdo dela
    aba.classList.add("ativa");
    const idConteudo = aba.dataset.aba;
    document.getElementById(idConteudo).classList.add("ativo");
  });
});


// ---------- 3. Perguntas frequentes (FAQ) ----------
const perguntas = document.querySelectorAll(".faq-pergunta");

perguntas.forEach(function (pergunta) {
  pergunta.addEventListener("click", function () {
    const item = pergunta.parentElement;
    item.classList.toggle("aberto");
  });
});


// ---------- 4. Contador dos números ----------
const contadores = document.querySelectorAll(".contador");
let jaContou = false;

function animarContadores() {
  contadores.forEach(function (contador) {
    const valorFinal = Number(contador.dataset.valor);
    let valorAtual = 0;
    const passo = Math.ceil(valorFinal / 40);

    const intervalo = setInterval(function () {
      valorAtual = valorAtual + passo;

      if (valorAtual >= valorFinal) {
        valorAtual = valorFinal;
        clearInterval(intervalo);
      }

      contador.textContent = valorAtual;
    }, 30);
  });
}

// Só começa a contar quando a seção aparece na tela
const secaoNumeros = document.querySelector(".numeros");

const observador = new IntersectionObserver(function (entradas) {
  if (entradas[0].isIntersecting && !jaContou) {
    jaContou = true;
    animarContadores();
  }
});

observador.observe(secaoNumeros);
