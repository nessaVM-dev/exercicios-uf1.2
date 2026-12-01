// ==========================================================================
// Desafio Bónus: Adivinha o Número
// ==========================================================================
function jogar() {
    const segredo = Math.floor(Math.random() * 100) + 1;

    let tentativas = 0;
    let acertou = false;

    while (acertou === false) {
        let resposta = prompt("Adivinha o número secreto (1 a 100):");

        if (resposta === null) {
            prompt("O jogo terminou! O número secreto era " + segredo);
            break;
        }

        let numero = Number(resposta);

        if (resposta.trim() === "" || isNaN(numero)) {
            prompt("Por favor, escreve um número válido!");
        } else {
            tentativas = tentativas + 1;

            if (numero === segredo) {
                acertou = true;

                prompt("Parabens! Acertaste em " + tentativas + " tentativas(s)!");
            } else if (numero < segredo) {
                prompt("O número secreto é MAIOR!")
            } else {
                prompt("O número secreto é MENOR!");
            }
        }
    }
}

jogar();