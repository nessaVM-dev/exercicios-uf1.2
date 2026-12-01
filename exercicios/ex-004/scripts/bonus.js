// ==========================================================================
// Desafio Bónus: A Eleição do Delegado de Turma
// ==========================================================================

// Um voto por formando (não mudem estes dados)
const votos = [
  "Keila",
  "Edson",
  "Keila",
  "Djon",
  "Edson",
  "Keila",
  "Mariana",
  "Djon",
  "Keila",
  "Edson",
];

// Escrevam o vosso código por baixo desta linha

function contarVotos(lista) {
  const contagem = {};

  for (const nome of lista) {
    if (contagem[nome] === undefined) {
      contagem[nome] = 0;
    }

    contagem[nome]++;
  }

  return contagem;
}

const resultados = contarVotos(votos);

const totalVotos = votos.length;

for (const nome in resultados) {
  const quantidade = resultados[nome];
  const percentagem = (quantidade / totalVotos) * 100;

  console.log(`${nome}: ${quantidade} voto(s), ${percentagem}%`);
}

let vencedor = "";
let maiorNumeroVotos = 0;

for (const nome in resultados) {
  if (resultados[nome] > maiorNumeroVotos) {
    maiorNumeroVotos = resultados[nome];
    vencedor = nome;
  }
}

console.log(`O delegado da turma é ${vencedor}, com ${maiorNumeroVotos} votos. `);