// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: Vanessa Moreira
// ==========================================================================

// 1. CONSTANTES

const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const MAXIMO_PESSOAS = 10;

const PESSOAS_COM_DESCONTO = 5;
const DESCONTO = 0.10;

const formulario = document.querySelector("form");

const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const telefone = document.querySelector("#telefone");
const data = document.querySelector("#data");
const adultos = document.querySelector("#adultos");
const criancas = document.querySelector("#criancas");
const encontro = document.querySelector("#encontro");
const comentarios = document.querySelector("#comentarios");
const termos = document.querySelector("#termos");

const total = document.querySelector("#total");
const tituloInscricoes = document.querySelector("#titulo-inscricoes");
const semInscricoes = document.querySelector("#sem-inscricoes");
const listaInscricoes = document.querySelector("#lista-inscricoes");
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

// 2. ARRAY PARA GUARDAR INSCRIÇÕES
let inscricoes = [];

const campos = [
    nome,
    email,
    telefone,
    data,
    adultos,
    criancas,
    encontro,
    termos,
    mensagem
  ];

// 3. FUNÇÃO PARA VALIDAR NOME
function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "Escrevam o nome completo (pelo menos 3 caracteres).";
  }

  return "";
}

// 4. FUNÇÃO PARA VALIDAR EMAIL
function validarEmail(emailInserido) {
  const email = emailInserido.trim();

  if (email === "") {
    return "Introduza o email.";
  }

  if (email.includes(" ")) {
    return "O email não pode conter espaços.";
  }

  const arroba = email.indexOf("@");
  const ponto = email.lastIndexOf(".");

  if (arroba < 1 || arroba !== email.lastIndexOf("@") || ponto < arroba + 2 || ponto === email.length -1) {
    return "Introduza um email válido.";
  }
  return "";
}

// 5. FUNÇÃO PARA VALIDAR TELEFONE
function validarTelefone(telefone) {
  if (telefone.length !== 7) {
    return "O telefone deve ter 7 digítos.";
  }

  return "";
}

// 6. FUNÇÃO PARA VALIDAR DATA
// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.

function validarData(data) {
  if (data === "") {
    return "Escolha uma data.";
  }

  if (data < hojeEmTexto()) {
    return "A data não pode estar no passado.";
  }

  return "";
}

// 7. FUNÇÃO PARA VALIDAR ADULTOS
function validarAdultos(numero) {
  if (!Number.isInteger(Number(numero))) {
    return "Introduza um número inteiro";
  }
  if (Number(numero) < 1 || !Number.isInteger(numero) > MAXIMO_PESSOAS) {
    return "O número de adultos deve estar entre 1 a 10.";
  }

  return "";
}

// 8. FUNÇÃO PARA VALIDAR CRIANÇA
function validarCrianca(numero) {
  if (!Number.isInteger(Number(numero))) {
    return "Introduza um número inteiro.";
  }
  if (Number(numero) < 0 || !Number.isInteger(numero) > MAXIMO_PESSOAS) {
    return "O número de crianças deve estar entre 0 a 10.";
  }

  return "";
}

// 9. FUNÇÃO PARA VALIDAR ENCONTRO
function validarPontoEncontro(pontoEncontro) {
  if (pontoEncontro === "") {
    return "Escolha um ponto de encontro.";
  }

  return "";
}

// 10. FUNÇÃO PARA VALIDAR CONDIÇÕES
function validarTermos(aceito) {
  if (!aceito) {
    return "Deve aceitar as condições.";
  }

  return "";
}

// 11. FUNÇÃO PARA MOSTRAR ERROS
function mostrarErro(campo, erro) {
  const paragrafo = document.querySelector(`#erro${campo.id}`);

  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
  } else {
    campo.removeAttribute("aria-invalid");
  }

  return erro;

}

// 12. FUNÇÃO VALIDAR CAMPOS DE INSCRIÇÕES
function validarCampo(campo) {
  let mensagem = "";

  switch (campo.id) {
    case "nome":
      mensagem = validarNome(campo.value);
      break;
    
    case "email":
      mensagem = validarEmail(campo.value);
      break;
    
    case "telefone":
      mensagem = validarTelefone(campo.value);
      break;

    case "data":
      mensagem = validarData(campo.value);
      break;

    case "adultos":
      mensagem = validarAdultos(campo.value);
      break;

    case "crianca":
      mensagem = validarCrianca(campo.value);
      break;

    case "ponto-encontro":
      mensagem = validarPontoEncontro(campo.value);
      break;

    case "termos":
      mensagem = validarTermos(campo.checked);
      break;
  }

  if (mensagem === "" && validarCrianca(criancas.value) === "" && Number(adultos.value) + Number(criancas.value) > MAXIMO_PESSOAS) {
    mensagem = "O total de pessoas não pode ultrapassar 10.";
  } else if (mensagem === "" && validarCrianca(criancas.value) === "" && Number(adultos.value) + Number(criancas.value) > MAXIMO_PESSOAS) {
    mensagem = "O total de pessoas não pode ultrapassar 10.";
  }

  mostrarErro(campo, mensagem);

  return mensagem;
}

// 13. VALIDAR TODOS OS CAMPOS
function validarFormulario() {

  let primeiroCampoComErro = null;

  campos.forEach(function(campo) {
    const erro = validarCampo(campo);

    if (erro !== "" && primeiroCampoComErro === null) {
      primeiroCampoComErro = campo;
    }
  });

  if (primeiroCampoComErro !== null) {
    primeiroCampoComErro.focus();
    return false;
  }

  return true;
}

// 14. FUNÇÃO PARA CALCULAR PREÇO TOTAL
function calcularTotal() {
  const quantidadeAdultos = Number(adultos.value);
  const quantidadeCriancas = Number(criancas.value);

  const pessoas = quantidadeAdultos + quantidadeCriancas;

  if (validarAdultos(adultos.value) !== "" || validarCrianca(criancas.value) !== "" || pessoas > MAXIMO_PESSOAS) {
    total.textContent = "-";
    return null;
  }

  let valorTotal = quantidadeAdultos * PRECO_ADULTO + PRECO_CRIANCA * quantidadeCriancas;

  if (pessoas >= PESSOAS_COM_DESCONTO) {
    valorTotal = valorTotal - valorTotal * DESCONTO;
  }

  total.textContent = valorTotal.toFixed(0);

  return valorTotal;
}

// 15. CONTADOR DE CARACTERES
function atualizarContador() {
    const quantidade = comentarios.value.length;

    contador.textContent = `${quantidade}/200 caracteres`;
}
// 16. FUNÇÃO PARA MOSTRAR INSCRIÇÃO
function mostrarInscricoes() {
  listaInscricoes.textContent = "";

  semInscricoes.hidden = inscricoes.length !== 0;

  inscricoes.forEach(function(inscricao) {
    const item = document.createElement("li");

    const texto = document.createElement("span");

    texto.textContent = 
      `Nomes: ${inscricao.nome}` + 
      `Pessoas: ${inscricao.adultos} adultos e ${inscricao.criancas} crianças` + 
      `Data: ${inscricao.data}` + 
      `Ponto de encontro: ${inscricao.encontro}` + 
      `Total: ${inscricao.total} ECV`;

    const botaoRemover = document.createElement("button");

    botaoRemover.textContent = "Remover";
     
    botaoRemover.addEventListener("click", function() {
      removerInscricao(inscricao.id);
    });

    item.appendChild(texto);
    item.appendChild(botaoRemover);

    listaInscricoes.appendChild(item);
  });

}

// 17. REMOVER INSCRIÇÃO
function removerInscricao(id) {
  inscricoes = inscricoes.filter(function(inscricao) {
    return inscricao.id !== id;
  });

  mostrarInscricoes();
}

// 18. EVENTO SUBMIT
formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  mensagem.textContent = "";

  const formularioValido = validarFormulario();

  if (!formularioValido) {
    return;
  }

  const valorTotal = calcularTotal();

  const novaInscricao = {

    id: Date.now(),

    nome: nome.value.trim(),

    email: email.value.trim(),

    telefone: telefone.value.trim(),

    data: data.value,

    adultos: Number(adultos.value),

    criancas: Number(criancas.value),

    encontro: encontro.value,

    comentarios: comentarios.value.trim(),

    total: valorTotal

  };

  inscricoes.push(novaInscricao);

  mostrarInscricoes();

  mensagem.textContent = `Obrigado, ${novaInscricao.nome}! A incrição foi registrada.`

  formulario.reset();

  campos.forEach(function(campo) {
    campo.removeAttribute("aria-invalid");

    const mostrarErro = document.querySelector(`#erro${campo.id}`);

    return "";
  });

  calcularTotal();
  atualizarContador();
});


// 19. EVENTO BLUR
campos.forEach(function(campo) {

  campo.addEventListener("blur", function() {

    validarCampo(campo);

    if (campo === adultos) {
      validarCampo(criancas);
    }

    if (campo === criancas) {
      validarCampo(adultos);
    }

  });

});

// 20. EVENTO INPUT
campos.forEach(function(campo) {

  campo.addEventListener("input", function() {

    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }

    if (campo === adultos) {
      validarCampo(criancas);
    }

    if (campo === criancas) {
      validarCampo(adultos);
    }

  });

});


// 21. ATUALIZAR O PREÇO AUTOMATICAMENTE
adultos.addEventListener("input", calcularTotal);
criancas.addEventListener("input", calcularTotal);


// 22. ATUALIZAR O CONTADOR AUTOMATICAMENTE
comentarios.addEventListener("input", atualizarContador);


// VALOR INICIAL
calcularTotal();
atualizarContador();
mostrarInscricoes();


