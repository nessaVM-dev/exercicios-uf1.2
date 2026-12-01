### Missão 4: O Relatório

Entreguem as respostas:

1. Índices:
   Porque é que o último elemento de um array é `ilhas[ilhas.length - 1]` e não `ilhas[ilhas.length]`? O que dá `ilhas[ilhas.length]`?
   Resposta: [Os índices de um array começam em 0 e não em 1. Por isso, o último elemento encontra-se na posição length - 1, porque o length representa a quantidade total de elementos e não o último índice. Se escrevermos ilhas[ilhas.length], o resultado será undefined, porque essa posição não existe no array.]

2. Array ou objeto:
   Na biblioteca, porque é que cada livro é um objeto e o conjunto dos livros é um array? Deem um exemplo vosso de uma coisa que guardariam num objeto e de outra que guardariam num array.
   Resposta: [Cada livro é um objeto porque possui várias propriedades relacionadas, como título, autor, ano, páginas e disponibilidade. O conjunto dos livros é um array porque precisamos de guardar vários livros numa única estrutura e percorrê-los, procurar ou filtrar lementos. Um exemplo de objeto seria um aluno, que pode ter nome, idade e turma. Um exemplo de array seria uma lista de disciplinas, como Matématica, Português, Inglês e História.]

3. `find` e `filter`:
   Qual é a diferença entre o que devolve o `find` e o que devolve o `filter`? O que devolve o `find` quando não encontra nada, e porque é que a `emprestar` tem de verificar isso?
   Resposta: [O método find() procura um elemento que corresponda a uma condição e devolve apenas o primeiro elemento encontrado. O método filter() devolve um novo array com todos os elementos que correspondem à condição. Quando o find() não encontra nada, devolve undefined. A função emprestar() tem de verificar esse resultado para confirmar se o livro existe antes de alterar a sua propriedade disponivel, evitando erros.]

4. Ciclo ou método:
   Na `mostrarConvidados` usaram um `for` com índice. Porque não um `for...of`? E na `contarDisponiveis`, que outra forma havia de contar, com um método do array?
   Resposta: [Na função mostrarConvidados() utilizámos um ciclo for com índice porque precisávamos de aceder à posição de cada convidado para apresentar a lista numerada a partir de 1. Também poderíamos utilizar for...of, mas precisaríamos de uma variável adicional para controlar a numeração. Na função contarDisponiveis(), poderíamos utilizar o método reduce() para contar os livros disponíveis, acumulando 1 sempre que encontrássemos um livro com disponivel igual a true.]

5. `const`:
   O array `convidados` foi criado com `const`, e mesmo assim o `push` e o `splice` mudaram-no. Porquê? O que acontecia se escrevessem `convidados = [];`?
   Resposta: [A palavra-chave const impede que uma variável receba uma nova atribuição, mas não impede que o conteúdo de um array ou as propriedades de um objeto sejam alterados. Por isso, podemos utilizar push() para adicionar elementos e splice() para remover elementos. Se escrevermos convidados = [];, acontece um erro porque estamos a tentar atribuir um novo array a uma variável declarada com const.]

