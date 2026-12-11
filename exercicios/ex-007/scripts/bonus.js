// ==========================================================================
// Desafio Bónus: Criar uma Conta
// ==========================================================================
 
const MINIMO_CARACTERES = 8; // o tamanho mínimo da palavra-passe

const formulario = document.querySelector("#conta");
const campoUtilizador = document.querySelector("#utilizador");
const campoSenha = document.querySelector("#senha");
const campoConfirmacao = document.querySelector("#confirmacao");

const botaoMostrar = document.querySelector("#mostrar");
const regraTamanho = document.querySelector("#regra-tamanho");
const regraMaiuscula = document.querySelector("#regra-maiuscula");
const regraAlgarismo = document.querySelector("#regra-algarismo");
const valorMensagem = document.querySelector("#mensagem");

const camposValidados = [
    campoUtilizador,
    campoSenha,
    campoConfirmacao
];
// Escrevam o vosso código por baixo desta linha

function temMaiuscula(texto) {
    for (let i = 0; i < texto.length; i++) {
        const caractere = texto[i];
        if (caractere >= "A" && caractere <= "z") {
            return true;
        }
    }

    return false;
}

function temAlgarismo(texto) {
  for (let i = 0; i < texto.length; i++) {
    const caractere = texto[i];
    if (caractere >= "0" && caractere <= "9") {
      return true;
    }
  }
  return false;
}

function atualizarRegra(itemRegra, cumprida) {
    const estado = itemRegra.querySelector(".estado");

    if (cumprida) {
        itemRegra.classList.add("cumprida");
        estado.textContent = "Cumprida:";
    } else {
        itemRegra.classList.remove("cumprida");
        estado.textContent = "Falta:";
    }
}

function atualizarRegrasSenha() {
    const senha = campoSenha.value;

    atualizarRegra(regraTamanho, senha.length >= MINIMO_CARACTERES);
    atualizarRegra(regraMaiuscula, temMaiuscula(senha));
    atualizarRegra(regraAlgarismo, temAlgarismo(senha));
}

function definirVisibilidadeSenha(visivel) {
    if (visivel) {
        campoSenha.type = "text";
        botaoMostrar.textContent = "Esconder";
        botaoMostrar.setAttribute("aria-passed", "true");
    } else {
        campoSenha.type = "password";
        botaoMostrar.textContent = "Mostrar";
        botaoMostrar.setAttribute("aria-passed", "false");
    }
}

botaoMostrar.addEventListener("click", () => {
    const estaEscondida = campoSenha.type === "password";
    definirVisibilidadeSenha(estaEscondida);
});

function validarUtilizador(utilizador) {
    if (utilizador.includes(" ")) {
        return "O nome de utilizador não pode ter espaços.";
    }

    if (utilizador.length < 3 || utilizador.length > 15) {
    return "O nome de utilizador tem de ter de 3 a 15 caracteres.";
    }

    return "";
}

function validarSenha(senha) {
    if (senha.length < MINIMO_CARACTERES || !temMaiuscula(senha) || !temAlgarismo(senha)) {
        return "A palavra-passe tem de cumprir as três regras.";
    }

    return "";
}

function validarConfirmacao(confirmacao, senha) {
    if (confirmacao === "") {
        return "Repitam a palavra-passe.";
    }

    if (confirmacao !== senha) {
        return "As palavras-passe não são iguais.";
    }

    return "";
}

function validarCampo(campo) {
    let erro = "";

    if (campo.id === "utilizador") {
        erro = validarUtilizador(campo.value);
    } else if (campo.id === "senha") {
        erro = validarSenha(campo.value);
    } else if (campo.id === "confirmacao") {
        erro = validarConfirmacao(campo.value, campoSenha.value);
    }

    const valorErro = document.querySelector(`#erro-${campo.id}`);
    valorErro.textContent = erro;

    if (erro !== "") {
        campo.setAttribute("aria-invalid", "true");
        return false;
    }

    campo.removeAttribute("aria-invalid");
        return true;
}

campoSenha.addEventListener("input", atualizarRegrasSenha);

for (const campo of camposValidados) {
    campo.addEventListener("blur", () => {
        validarCampo(campo);
    });

    campo.addEventListener("input", () => {
        if (campo.getAttribute("aria-invalid") === "true") {
        validarCampo(campo);
        }

        if (campo === campoSenha && campoConfirmacao.getAttribute("aria-invalid") === "true") {
            validarCampo(campoConfirmacao);
        }
    });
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

    const nomeUtilizador = campoUtilizador.value;
    valorMensagem.textContent = `Conta criada para ${nomeUtilizador}.`;

    formulario.reset();
    atualizarRegrasSenha();
    definirVisibilidadeSenha(false);
});