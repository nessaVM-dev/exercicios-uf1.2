// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade

// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const formulario = document.querySelector("#inscricao");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoIdade = document.querySelector("#idade");
const campoPercurso = document.querySelector("#percurso");
const campoTelefone = document.querySelector("#telefone");
const campoRegulamento = document.querySelector("#regulamento");

const valorPreco = document.querySelector("#preco");
const valorMensagem = document.querySelector("#mensagem");
const listaInscritos = document.querySelector("#lista-inscritos");
const semInscritos = document.querySelector("#sem-inscritos");

const inscritos = []; // as inscrições feitas, pela ordem
let proximoDorsal = 101; // o número do dorsal da próxima inscrição

const camposValidados = [
  campoNome,
  campoEmail,
  campoIdade,
  campoPercurso,
  campoTelefone,
  campoRegulamento
];

// Escrevam o vosso código por baixo desta linha
function validarNome(nome) {
  if (nome.trim().length < 3) {
    return " Escrevam o nome (pelo menos 3 letras).";
  }

  return "";
}

function validarEmail(email) {
  if(email.trim() === "") {
    return "Escrevam o e-mail.";
  }

  const posicaoArroba = email.indexOf("@");

  if (email.includes(" ") || posicaoArroba === -1 || posicaoArroba === 0 || posicaoArroba === email.length - 1) {
    return "Escrevam um e-mail como ana@exemplo.cv";
  }

  return "";
}

function validarIdade(idade) {
  if (idade.trim() === "") {
    return "A idade tem de ser um número inteiro de 10 a 80."
  }

  const idadeNumero = Number(idade);

  if (!Number.isInteger(idadeNumero) || idadeNumero < IDADE_MINIMA || idadeNumero > IDADE_MAXIMA) {
    return "A idade tem de ser um número inteiro de 10 a 80.";
  }

  return "";
}

function validarPercurso(percurso, idade) {
  if (percurso === "") {
    return "Escolham o percurso";
  }

  if (percurso === "10 km" && validarIdade(idade) === "" && Number(idade) < IDADE_MINIMA_10KM) {
    return `O percurso de 10 km é só a partir dos ${IDADE_MINIMA_10KM} anos.`;
  }

  return "";
}

function validarTelefone(telefone) {
  if (telefone.length !== 7) {
    return "O telefone tem de ter 7 algarismos";
  }

  for (let i = 0; i < telefone.length; i++) {
    const caractere = telefone[i];
    if (caractere < "0" || caractere > "9") {
      return "O telefone só pode ter algarismos.";
    }
  }

  return "";

}

function validarRegulamento(marcado) {
  if (!marcado) {
    return "Para se inscreverem, têm de aceitar o regulamento.";
  }

  return "";
}

function validarCampo(campo) {
  let erro = "";

  if (campo.id === "nome"){
    erro = validarNome(campo.value);
 }
 else if (campo.id === "email") {
    erro = validarEmail(campo.value);
 }
  else if (campo.id === "idade") {
    erro = validarIdade(campo.value);
 }
  else if (campo.id === "percurso") {
    erro = validarPercurso(campo.value, campoIdade.value);
 }
  else if (campo.id === "telefone") {
    erro = validarTelefone(campo.value);
 }
  else if (campo.id === "regulamento") {
    erro = validarRegulamento(campo.checked);
 }

 const elementoErro = document.querySelector(`#erro-${campo.id}`);
 elementoErro.textContent = erro;

 if (erro !== "") {
  campo.setAttribute("aria-invalid", "true");
  return false;
 }

 campo.removeAttribute("aria.invalid");
 return true;
 
}

function calcularPreco(percurso, idade) {
  let preco = PRECOS[percurso];

  if (Number(idade) < IDADE_MEIO_PRECO) {
    preco = preco / 2;
  }

  return preco;
}

function atualizarPreco() {
  const percurso = campoPercurso.value;
  const idadeTexto = campoIdade.value;

  if (percurso === "" || PRECOS[percurso] === undefined || validarIdade(idadeTexto) !== "") {
    valorPreco.textContent = "-";
    return;
  }

  valorPreco,textContent = calcularPreco(percurso, Number(idadeTexto));
}

function desenharInscritos() {
  listaInscritos.textContent = "";
  semInscritos.hidden = inscritos.length > 0;

  for (const inscrito of inscritos) {
    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = `Dorsal ${inscrito.dorsal}: ${inscrito.nome}, ${inscrito.percurso} (${inscrito.preco} escudos)`;

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.className = "botao botao-secundario";
    botaoRemover.textContent = "Remover";
    botaoRemover.setAttribute("aria-label", `Remover a inscrição de ${inscrito.nome}`);

    botaoRemover.addEventListener("click", () => {
      const indice = inscritos.indexOf(inscrito);
      if (indice !== -1) {
        inscritos.splice(indice, 1);
      }

      valorMensagem.textContent = `A inscrição de ${inscrito.nome} foi removida.`;
      desenharInscritos();
    });

    item.append(texto, botaoRemover);
    listaInscritos.append(item);
  }
}

function inscrever() {
  const idadeNumero = Number(campoIdade.value);
  const percurso = campoPercurso.value;

  const novoInscrito = {
    dorsal: proximoDorsal,
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    idade: idadeNumero,
    percurso: percurso,
    telefone: campoTelefone.value,
    preco: calcularPreco(percurso, idadeNumero),
  };

  inscritos.push(novoInscrito);
  proximoDorsal += 1;

  desenharInscritos();
  valorMensagem.textContent = `Inscrição feita! ${novoInscrito.nome} tem o dorsal ${novoInscrito.dorsal}.`;

  formulario.reset();
  atualizarPreco();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  valorMensagem.textContent = "";

  let primeiroCampoErrado = null;

  for (const campo of camposValidados) {
    const estaCerto = validarCampo(campo);
    if (!estaCerto && primeiroCampoErrado === null) {
      primeiroCampoErrado = campo;
    }
  }

  if (primeiroCampoErrado !== null) {
    primeiroCampoErrado.focus();
    return;
  }

  inscrever();
});

for (const campo of camposValidados) {
  campo.addEventListener("blur", () => {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }

    if (campo === campoIdade && campoPercurso.getAttribute("aria-invalid") === "true") {
      validarCampo(campoPercurso);
    }
  });
}

campoIdade.addEventListener("input", atualizarPreco);
campoPercurso.addEventListener("input", atualizarPreco);

atualizarPreco();
desenharInscritos();