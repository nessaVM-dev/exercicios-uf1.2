// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

function  pedirNumeroPositivo(pergunta) {
    let numero = Number(prompt(pergunta));

    while (numero <= 0) {
        numero = Number(prompt(pergunta));
    }

    return numero;
} 

function  diasParaPoupar(objetivo, porDia) {
    let total = 0;
    let dias = 0;
    let semana = 0;

    while (total < objetivo) {
        dias++;

        total += porDia;

        if (dias % 7 === 0) {
            total += 500;
            semana ++;

            console.log(`Semana ${semana}: ${total} escudos`);
        }
    }

    return dias;
}

function semanasEDias(dias) {
    let semanas = Math.floor(dias / 7);
    let diasRestantes = dias % 7;

    return `${semanas} semana(s) e ${diasRestantes} dias(s)`;
}

let objetivo = pedirNumeroPositivo("Qual é o preço da viagem?");
let porDia = pedirNumeroPositivo("Quanto conseguem poupar por dia?");

let diasNecessarios = diasParaPoupar(objetivo, porDia);

let resultado = semanasEDias(diasNecessarios);

if (objetivo > 0 && porDia > 0) {
    let diasNecessarios = diasParaPoupar(objetivo, porDia);

    let tempo = semanasEDias(diasNecessarios);

    console.log(`Precisam de ${diasNecessarios} dias: ${tempo}.`);

} else {
    console.log("Cálculo canselado");
}




