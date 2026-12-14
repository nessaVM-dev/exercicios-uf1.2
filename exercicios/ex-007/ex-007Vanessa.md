### Missão 5: O Relatório

Entreguem as respostas:

1. O envio sem JavaScript:
   O que aconteceu no passo 2 da Missão 1, à página, ao endereço e ao que tinham escrito? O que mudou no passo 5, e porquê?
   Resposta: [No primeiro teste, quando cliquei em inscrever. o formulário foi enviado e a página recarregou. Os dados que tinha escrito deixaram de aparecer nos campo. O endereço também podia mudar devido ao envio do formulário. No segundo teste, depois de utilizar o preventDefault(), a página deixou de recarregar e os dados continuaram nos campos. Isto aconteceu porque o JavaScript impediu o comportamento normal do formulário.]

2. O `value`:
   O que deu `document.querySelector("#idade").value + 1` na Missão 1? Porquê? E como é que se faz a conta certa?
   Resposta: [O resultado foi 151, porque o value devolve um texto e não um número. Quando juntamos m texto com um número, o javascript junta os dois valores em vez de fazer soma. Para fazer a conta corretamente, devemos utilizar Number() para transformar o texto num número.]

3. Uma função por regra:
   As regras devolvem a mensagem de erro, em vez de a escreverem logo na página. Deem duas vantagens desta forma de trabalhar.
   Resposta: [Duas vantagens são: O código fica mais organizado e fácil de compreender, porque cada função tem uma responsabilidade. Podemos testar cada função separadamente e reutilizá-la sempre que precisarmos.]

4. A acessibilidade:
   O que acontece, para quem usa um leitor de ecrã, graças ao `aria-describedby`, ao `aria-invalid` e ao `focus()` no primeiro campo errado?
   Resposta: [Estas ferramentas ajudam as pessoas a perceber e corrigir os erros do formulário. aria-describedby ajuda o leitor de ecrã a identificar a mensagem de erro associada ao campo. aria-invalid informa que o campo tem um valor incorreto. focus() coloca o cursor no primeiro campo com erro, para a pessoa saber onde deve começar a corrigir. Assim, o formulário fica mais fácil de utilizar para todas as pessoas.]

5. O `blur` e o `input`:
   Porque é que, num campo sem erro, não validamos a cada letra (evento `input`)? O que ia ver quem começasse a escrever o e-mail?
   Resposta: [Porque não queremos mostrar uma mensagem de erro enquanto a pessoa ainda está a escrever o e-mail. Se validássemos a cada letra desde o início, a pessoa veria uma mensagem de erro logo que começasse a escrever, mesmo que ainda não tivesse terminado. Por isso, primeiro validamos quando a pessoa sai do campo (blur). Depois, enquanto escreve (input), voltamos a validar apenas se aquele campo já tiver apresentado um erro.]

