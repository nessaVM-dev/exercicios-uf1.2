// ==========================================================================
// A Biblioteca da Escola
// ==========================================================================

// Os livros da biblioteca (não mudem estes dados)
const livros = [
  {
    titulo: "O Mar de Santo Antão",
    autor: "Lúcia Fortes",
    ano: 1998,
    paginas: 212,
    disponivel: true,
  },
  {
    titulo: "Contos da Ribeira Grande",
    autor: "Lúcia Fortes",
    ano: 2005,
    paginas: 148,
    disponivel: false,
  },
  {
    titulo: "A Morna do Pescador",
    autor: "Manuel Semedo",
    ano: 1987,
    paginas: 96,
    disponivel: true,
  },
  {
    titulo: "Chuva no Fogo",
    autor: "Inês Varela",
    ano: 2012,
    paginas: 310,
    disponivel: true,
  },
  {
    titulo: "O Último Barco para o Maio",
    autor: "Manuel Semedo",
    ano: 1979,
    paginas: 254,
    disponivel: false,
  },
  {
    titulo: "Histórias da Praia",
    autor: "Inês Varela",
    ano: 2020,
    paginas: 180,
    disponivel: true,
  },
];

// Escrevam o vosso código por baixo desta linha

// 1. Mostrar livros
function mostrarLivros() {
  for (const livro of livros) {
    let estado = livro.disponivel ? "disponível" : "emprestado";

    console.log(`${livro.titulo}, de ${livro.autor} (${livro.ano}): ${estado}`);
  }

}

// 2. Contar livros disponiveis
function contarDisponiveis() {
  return livros.filter(function(livro) {
    return livro.disponivel === true;
  }).length;

}

// 3. Somar páginas de todos os livros
function totalPaginas() {
  let total = 0;

  for (const livro of livros) {
    total += livro.paginas;
  }

  return total;

}

// 4. Procurar livro pelo título
function procurarLivro(titulo) {
  return livros.find(function(livro) {
    return livro.titulo === titulo;

  })

}

// 5. Emprestar livro
function emprestar(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
  } else if (livro.disponivel === false) {
    console.log(`"${titulo}" já está emprestado.`);
  } else {
    livro.disponivel = false;
    console.log(`Emprestaram "${titulo}".`);
  }

}

// 6. Devolver livro
function devolver(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
  } else if (livro.disponivel === true) {
    console.log(`"${titulo}" já estava na biblioteca.`);
  } else {
    livro.disponivel = true;
    console.log(`Devolveram "${titulo}".`)
  }

}

// 7. Procurar livros por autor
function livrosDe(autor) {
  return livros.filter(function(livro) {
    return livro.autor === autor;
  });

}

// 8. Testes
mostrarLivros();

console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);
console.log(`Total de páginas: ${totalPaginas()}`);

emprestar("Chuva no Fogo");
emprestar("Chuva no Fogo");
emprestar("O Diário de Pedra");

devolver("Contos da Ribeira Grande");
devolver("A Morna do Pescador");

console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);

// 9. Mostrar títulos por autor
console.log(
  `De Manuel Semedo: ${livrosDe("Manuel Semedo")
    .map(function(livro) {
      return livro.titulo;
    })
    .join(",")}`
);

// 10. Contar livros anteriores a 2000
const livrosAntigos = livros.filter(function(livro) {
  return livro.ano < 2000;
});

console.log(`Livros de antes de 200: ${livrosAntigos.length}`);




