// FILA ZERO - Página "Pegar senha"

// Menu do celular
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");
btnMenu.addEventListener("click", function () { menu.classList.toggle("aberto"); });

const form = document.getElementById("form-senha");
const botoesModo = document.querySelectorAll(".modo");
const campoCpf = document.getElementById("cpf").parentElement;
let modo = "agora";

// Data mínima = hoje
document.getElementById("data").min = new Date().toISOString().split("T")[0];

// Alterna entre "pegar agora" e "agendar"
botoesModo.forEach(function (botao) {
  botao.addEventListener("click", function () {
    botoesModo.forEach(function (b) { b.classList.remove("ativo"); });
    botao.classList.add("ativo");
    modo = botao.dataset.modo;
    form.classList.toggle("agendando", modo === "agendar");
    document.getElementById("btn-enviar").textContent =
      modo === "agora" ? "Pegar minha senha" : "Confirmar agendamento";
  });
});

// Máscara do CPF
document.getElementById("cpf").addEventListener("input", function (e) {
  let v = e.target.value.replace(/\D/g, "").slice(0, 11);
  v = v.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  e.target.value = v;
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const cpf = document.getElementById("cpf").value.replace(/\D/g, "");
  if (cpf.length !== 11) { campoCpf.classList.add("invalido"); return; }
  campoCpf.classList.remove("invalido");

  const partes = document.getElementById("ubs").value.split("|");
  const naFila = Number(partes[0]);
  const servico = document.getElementById("servico").value;
  const prioridade = document.getElementById("prioridade").checked;

  // Prioridade entra na frente; senão vai para o fim da fila
  const antes = prioridade ? Math.min(2, naFila) : naFila;
  const prefixo = prioridade ? "P-" : "A-";
  const numero = prefixo + String(Math.floor(Math.random() * 90) + 10).padStart(3, "0");

  document.getElementById("ticket-vazio").hidden = true;
  document.getElementById("ticket-resultado").hidden = false;
  document.getElementById("t-ubs").textContent = partes[1];
  document.getElementById("t-numero").textContent = numero;
  document.getElementById("t-tipo").textContent = servico + (prioridade ? " · Prioridade" : "");

  if (modo === "agora") {
    document.getElementById("t-info").style.display = "grid";
    document.getElementById("t-status").textContent = "Senha ativa";
    document.getElementById("t-posicao").textContent = antes + 1;
    document.getElementById("t-antes").textContent = antes;
    document.getElementById("t-tempo").textContent = antes * 4 + " min";
    document.getElementById("t-frase").textContent =
      "Você é o número " + (antes + 1) + ". Existem " + antes + " pessoas antes de você.";
    document.getElementById("t-barra").style.width = Math.max(10, 100 - antes * 4) + "%";
  } else {
    const data = document.getElementById("data").value;
    if (!data) { alert("Escolha a data do agendamento."); return; }
    const dataBr = data.split("-").reverse().join("/");
    document.getElementById("t-info").style.display = "none";
    document.getElementById("t-status").textContent = "Agendado";
    document.getElementById("t-frase").textContent =
      "Seu atendimento está marcado para " + dataBr + " às " + document.getElementById("hora").value + ".";
    document.getElementById("t-barra").style.width = "100%";
  }
});

// Cancelar
document.getElementById("btn-cancelar").addEventListener("click", function () {
  document.getElementById("ticket-resultado").hidden = true;
  document.getElementById("ticket-vazio").hidden = false;
  form.reset();
});
