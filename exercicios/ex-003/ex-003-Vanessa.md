### Missão 4: O Relatório

Entreguem as respostas:

1. `for` ou `while`:
   Na tabuada usaram um `for` e no mealheiro um `while`. Porquê?
   Resposta: [Na realização da tabuada utilizei o ciclo for, porque sabia quantas vezes queria repetir as intruções. Neste exercício, precisava de apresentar dez multiplivações, começando em 1 e terminando em 10. O ciclo for permitiu controlar as repetições através de três partes: o ínicio (let i = 1), a condição ou quando termina (i <= 10) e o passo ou acrescentar (i++). No melhadeiro, o ciclo adequado é o while, porque não sabemos inicialmente quantos dias serão necessários para atingir o valor pretendido. O ciclo continua enquanto o dineiro acumulado for inferior ao objetivo.]

2. `do...while`:
   Porque é que o `do...while` é o ciclo certo para perguntar até a resposta ser válida?
   Resposta: [Utilizai o ciclo do...while na função pedirNumeroDe1a10() porque precisava de perguntar ao utilizador qual a tabuada que queria consultar, repetindo a pergunta enquanto a resposta não fosse válida. Este ciclo executa primeiro as instruções e só depois verifica a condição. Por isso, garante que a pergunta aparece pelo menos uma vez.Também utilizei Number.isInteger() para verificar se o valor introduzido é um número inteiro, e as condições numero < 1 e numero > 10 para garantir que o número está entre 1 e 10. Se o utilizador carregar em Cancelar, a função devolve 0 através do return, evitando que o programa continue a executar sem necessidade.]

3. `return`:
   Qual é a diferença entre a `mostrarTabuada`, que mostra, e a `somarTabuada`, que devolve? Quando é que uma função deve devolver em vez de mostrar?
   Resposta: [No exercício utilizei duas funções com comportamentos diferentes. A função mostrarTabuada(numero) apresenta os resultados na Console através do console.log(). Já a função somarTabuada(numero) calcula a somaTabuada(numero) calcula a soma dos dez resultados e utiliza o return para devolver o valor calculado. O console.log() serve para mostrar informações na Console, enquanto o return devolve um resultado que pode ser guardado numa variável e utilizado noutras partes do programa.Por exemplo, guardei o resultado da função somarTabuada(numero) na constante soma, para depois apresentar a mensagem com o valor total.]

4. Ciclo infinito:
   O que acontecia no `pedirNumeroPositivo` se não tratassem o Cancelar? Porquê?
   Resposta: [Se não tratássemos a opção Canselar na função pedriNumero Positivo(), o programa poderia entrar num ciclo infinito. Isto aconteceria porque, ao carregar em Cancelar, o prompt() devolve null. Sem verificar essa situação, o programa poderia continuar a repetir a pergunta sem permitir que o utilizador saísse corretamente do ciclo.Para evitar este problema, devemos verificar se a resposta é null e utilizar return 0 para terminar a função.]

5. Âmbito:
   Na função `diasParaPoupar` há uma variável `total`. Conseguem usá-la fora da função? Porquê?
   Resposta: [A variavel total, quando declarada com let dentro da função diasParaPoupar(), não pode ser utilizada diretamente fora dessa função. Isto acontece porque o seu âmbito é local, ou seja, a variável só existe dentro do bloco ou da função onde foi criada. Se precisarmos de utilizar o valor fora da função, devemos devolvê-lo através do return.]

