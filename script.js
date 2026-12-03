const $ = (id) => document.getElementById(id);

let gorjeta = null; // só calcula depois que a pessoa clicar numa porcentagem

function formatar(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcular() {
  if (gorjeta === null) return;

  const conta = parseFloat($("billAmount").value);
  let pessoas = parseInt($("people").value, 10);
  if (isNaN(pessoas) || pessoas < 1) pessoas = 1;

  const base = isNaN(conta) || conta < 0 ? 0 : conta;
  const valorGorjeta = base * (gorjeta / 100);
  const total = base + valorGorjeta;

  $("tipValue").textContent = formatar(valorGorjeta);
  $("totalValue").textContent = formatar(total);
  $("perPerson").textContent = formatar(total / pessoas);
  $("resultado").hidden = false;
}

// Clicou na porcentagem: já mostra o resultado
document.querySelectorAll(".opcoes button").forEach((botao) => {
  botao.addEventListener("click", () => {
    gorjeta = Number(botao.dataset.tip);
    document.querySelectorAll(".opcoes button").forEach((b) => {
      b.setAttribute("aria-pressed", b === botao ? "true" : "false");
    });
    calcular();
  });
});

// Se mudar a conta ou as pessoas depois, atualiza sozinho
$("billAmount").addEventListener("input", calcular);
$("people").addEventListener("input", calcular);