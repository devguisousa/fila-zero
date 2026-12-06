const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

const salas = {
  "Clínico geral": 2,
  "Vacinação": 5,
  "Odontologia": 3,
  "Exames": 4
};

let fila = [
  { numero: "P-012", servico: "Vacinação", prioridade: true },
  { numero: "A-045", servico: "Clínico geral", prioridade: false },
  { numero: "A-046", servico: "Clínico geral", prioridade: false },
  { numero: "B-011", servico: "Odontologia", prioridade: false },
  { numero: "A-047", servico: "Exames", prioridade: false },
  { numero: "A-048", servico: "Clínico geral", prioridade: false }
];

let atendidos = 86;
let filtro = "Todos";
let contadorBalcao = 12;
let contadorPrioridade = 13;

const chamada = document.getElementById("chamada");
const btnChamar = document.getElementById("btn-chamar");
const lista = document.getElementById("lista-fila");
const filaVazia = document.getElementById("fila-vazia");
const filtros = document.querySelectorAll(".filtros .aba");
const formBalcao = document.getElementById("form-balcao");
const ticket = document.getElementById("ticket");
const relogio = document.getElementById("relogio");

function formatarTempo(minutos) {
  if (minutos < 60) {
    return minutos + " min";
  }
  const horas = Math.floor(minutos / 60);
  const resto = String(minutos % 60).padStart(2, "0");
  return horas + "h" + resto;
}

function textoTag(senha) {
  if (senha.prioridade) {
    return '<span class="tag tag-prioridade">Prioridade</span>';
  }
  if (senha.numero.startsWith("B")) {
    return '<span class="tag tag-balcao">Balcão</span>';
  }
  return '<span class="tag">App</span>';
}

function mostrarFila() {
  lista.innerHTML = "";

  fila.forEach(function (senha) {
    if (filtro === "Todos" || senha.servico === filtro) {
      lista.innerHTML += "<li><strong>" + senha.numero + "</strong><span>" + senha.servico + "</span>" + textoTag(senha) + "</li>";
    }
  });

  filaVazia.hidden = lista.innerHTML !== "";
  btnChamar.disabled = fila.length === 0;

  document.getElementById("total-atendidos").textContent = atendidos;
  document.getElementById("total-fila").textContent = fila.length;
  document.getElementById("total-espera").textContent = formatarTempo(fila.length * 4);
}

function colocarNaFila(senha) {
  if (senha.prioridade) {
    let posicao = 0;
    while (posicao < fila.length && fila[posicao].prioridade) {
      posicao++;
    }
    fila.splice(posicao, 0, senha);
  } else {
    fila.push(senha);
  }
}

btnChamar.addEventListener("click", function () {
  const proxima = fila.shift();
  atendidos++;

  document.getElementById("numero-atual").textContent = proxima.numero;
  document.getElementById("servico-atual").textContent = proxima.servico;
  document.getElementById("sala-atual").textContent = salas[proxima.servico];

  chamada.classList.remove("nova");
  setTimeout(function () {
    chamada.classList.add("nova");
  }, 10);

  mostrarFila();
});

filtros.forEach(function (botao) {
  botao.addEventListener("click", function () {
    filtros.forEach(function (item) {
      item.classList.remove("ativa");
    });
    botao.classList.add("ativa");

    filtro = botao.dataset.filtro;
    mostrarFila();
  });
});

formBalcao.addEventListener("submit", function (e) {
  e.preventDefault();

  const servico = document.querySelector('input[name="servico"]:checked').value;
  const prioridade = document.getElementById("prioridade").checked;
  let numero;

  if (prioridade) {
    contadorPrioridade++;
    numero = "P-" + String(contadorPrioridade).padStart(3, "0");
  } else {
    contadorBalcao++;
    numero = "B-" + String(contadorBalcao).padStart(3, "0");
  }

  const senha = { numero: numero, servico: servico, prioridade: prioridade };
  colocarNaFila(senha);

  const antes = fila.indexOf(senha);

  document.getElementById("t-numero").textContent = numero;
  document.getElementById("t-tipo").textContent = servico + (prioridade ? " · Prioridade" : "");
  document.getElementById("t-posicao").textContent = antes + 1 + "º";
  document.getElementById("t-antes").textContent = antes;
  document.getElementById("t-espera").textContent = formatarTempo(antes * 4);
  ticket.classList.toggle("prioritaria", prioridade);

  ticket.hidden = true;
  setTimeout(function () {
    ticket.hidden = false;
  }, 10);

  formBalcao.reset();
  mostrarFila();
});

function atualizarRelogio() {
  relogio.textContent = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);
mostrarFila();
