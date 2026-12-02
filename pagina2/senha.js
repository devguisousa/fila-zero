// ==========================================
// FILA ZERO - Página "Pegar senha"
// ==========================================

// ---------- Menu do celular ----------
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

// ---------- Elementos que vamos usar ----------
const form = document.getElementById("form-senha");
const botoesModo = document.querySelectorAll(".modo");
const btnEnviar = document.getElementById("btn-enviar");
const inputCpf = document.getElementById("cpf");
const inputData = document.getElementById("data");
const campoCpf = document.getElementById("campo-cpf");
const campoData = document.getElementById("campo-data");
const ticketVazio = document.getElementById("ticket-vazio");
const ticket = document.getElementById("ticket-resultado");

let modo = "agora"; // "agora" ou "agendar"

// Não deixa escolher uma data que já passou
inputData.min = new Date().toISOString().split("T")[0];

// ---------- Alterna entre "Pegar senha agora" e "Agendar horário" ----------
botoesModo.forEach(function (botao) {
  botao.addEventListener("click", function () {
    botoesModo.forEach(function (b) {
      b.classList.remove("ativo");
    });
    botao.classList.add("ativo");

    modo = botao.dataset.modo;
    form.classList.toggle("agendando", modo === "agendar");

    if (modo === "agora") {
      btnEnviar.textContent = "Pegar minha senha";
    } else {
      btnEnviar.textContent = "Confirmar agendamento";
    }
  });
});

// ---------- Máscara do CPF (000.000.000-00) ----------
inputCpf.addEventListener("input", function () {
  let v = inputCpf.value.replace(/\D/g, "").slice(0, 11); // só números
  v = v.replace(/(\d{3})(\d)/, "$1.$2");
  v = v.replace(/(\d{3})(\d)/, "$1.$2");
  v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  inputCpf.value = v;
  campoCpf.classList.remove("invalido"); // some o erro enquanto digita
});

inputData.addEventListener("change", function () {
  campoData.classList.remove("invalido");
});

// ---------- Funções de ajuda ----------

// Pega o valor do radio marcado de um grupo (ex: "servico")
function valorMarcado(nome) {
  return document.querySelector('input[name="' + nome + '"]:checked').value;
}

// Transforma minutos em texto: 15 -> "15 min", 92 -> "1h32"
function formatarTempo(minutos) {
  if (minutos < 60) {
    return minutos + " min";
  }
  const horas = Math.floor(minutos / 60);
  const resto = String(minutos % 60).padStart(2, "0");
  return horas + "h" + resto;
}

// Preenche os 3 quadradinhos de informação da senha
function preencherInfo(valores, legendas) {
  for (let i = 0; i < 3; i++) {
    document.getElementById("t-info" + (i + 1)).textContent = valores[i];
    document.getElementById("t-label" + (i + 1)).textContent = legendas[i];
  }
}

// ---------- Enviar o formulário ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // 1. Validação
  const cpf = inputCpf.value.replace(/\D/g, "");
  if (cpf.length !== 11) {
    campoCpf.classList.add("invalido");
    inputCpf.focus();
    return;
  }

  if (modo === "agendar" && inputData.value === "") {
    campoData.classList.add("invalido");
    inputData.focus();
    return;
  }

  // 2. Dados escolhidos
  const partes = valorMarcado("ubs").split("|"); // ex: "4|UBS Centro"
  const naFila = Number(partes[0]);
  const nomeUbs = partes[1];
  const servico = valorMarcado("servico");
  const prioridade = document.getElementById("prioridade").checked;

  // Prioridade entra quase na frente; os outros vão para o fim da fila
  const antes = prioridade ? Math.min(2, naFila) : naFila;
  const prefixo = prioridade ? "P-" : "A-";
  const numero = prefixo + String(Math.floor(Math.random() * 90) + 10).padStart(3, "0");

  // 3. Mostra a senha
  ticketVazio.hidden = true;
  ticket.hidden = false;
  ticket.classList.toggle("prioritaria", prioridade);

  document.getElementById("t-numero").textContent = numero;
  document.getElementById("t-tipo").textContent = servico + (prioridade ? " · Prioridade" : "");
  document.getElementById("t-ubs").textContent = nomeUbs;

  const barra = document.getElementById("t-barra");
  const frase = document.getElementById("t-frase");

  if (modo === "agora") {
    document.getElementById("t-status").textContent = "Senha ativa";
    preencherInfo(
      [antes + 1, antes, formatarTempo(antes * 4)],
      ["sua posição", "pessoas antes", "de espera"]
    );
    barra.style.width = Math.max(10, 100 - antes * 4) + "%";

    if (antes === 0) {
      frase.textContent = "Você é o próximo. Já pode ir para a unidade.";
    } else {
      frase.textContent = "Avisamos quando faltarem 3 pessoas. Até lá, espere onde preferir.";
    }
  } else {
    const dataBr = inputData.value.split("-").reverse().join("/"); // 2026-12-05 -> 05/12/2026
    const hora = valorMarcado("hora");

    document.getElementById("t-status").textContent = "Agendado";
    preencherInfo(
      [dataBr.slice(0, 5), hora, "15 min"],
      ["dia", "horário", "chegue antes"]
    );
    barra.style.width = "100%";
    frase.textContent = "Atendimento marcado para " + dataBr + " às " + hora + ".";
  }

  // No celular, rola a tela até a senha
  ticket.scrollIntoView({ behavior: "smooth", block: "center" });
});

// ---------- Cancelar a senha ----------
document.getElementById("btn-cancelar").addEventListener("click", function () {
  ticket.hidden = true;
  ticketVazio.hidden = false;
  form.reset();

  // Volta o formulário para o modo "agora"
  botoesModo[0].click();
});
