// ==========================================================================
// A Lista de Convidados
// ==========================================================================

// Os convidados que já confirmaram (não mudem esta linha)
const convidados = ["Keila", "Djon", "Mariana", "Edson", "Lina", "Dulce"];

// Escrevam o vosso código por baixo desta linha

// 1. Mostrar convidados
function  mostrarConvidados() {
    for(let i = 0; i < convidados.length; i++) {
        console.log(`${i + 1}. ${convidados[i]}`);
    }

    console.log(`Total: ${convidados.length} convidados`);

}

// 2. Formatar nome
function formatarNome(texto) {
    texto = texto.trim();

    return texto.slice(0, 1).toUpperCase() + texto.slice(1).toLowerCase();

}

// 3. Convidar
function convidar(nome) {
    nome = formatarNome(nome);

    if (nome === "") {
        console.log("Escrevam um nome.");
    } else if (convidados.includes(nome)) {
        console.log(`${nome} já está na lista.`);
    } else {
        convidados.push(nome);
        console.log(`${nome} foi convidado(a).`);
    }

}

// 4. Desconvidar
function desconvidar(nome) {
    nome = formatarNome(nome);

    let posicao = convidados.indexOf(nome);

    if (posicao !== -1) {
        convidados.splice(posicao, 1);
        console.log(`${nome} saiu da lista.`);
    } else {
        console.log(`${nome} não está na lista.`);
    }

}

// Procurar convidados por letra
function comecamPor(letra) {
    return convidados.filter(function(nome) {
        return nome.toLowerCase().startsWith(letra.toLowerCase());
    });

}

// 6. Teste
mostrarConvidados();

convidar(" ana ");
convidar("djon");
convidar("   ");

desconvidar("EDSON");
desconvidar("Rui");

mostrarConvidados();

console.log(`Começam por D: ${comecamPor("d").join(", ")}`);
console.log(`Começam por Z: ${comecamPor("z").length}`);
