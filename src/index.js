
export function contaPalavras(texto) {
    const paragrafos = extraiParagrafos(texto); //Chama a função 

    const contagem = paragrafos.flatMap((paragrafo) => {  // O flatMap aplica uma função a cada parágrafo e achata o resultado em um único array //O flat map vai achatar a array em uma só array
        if (!paragrafo) return []; //o if vai verificar se é paragrafo; caso a array seja vazia, o js declara como false e retorna []
        return verificaPalavrasDuplicadas(paragrafo); //chama a função informando o index da array (paragrafo)
    })

    return (contagem); //retorna contagem
}

function extraiParagrafos(texto) {
     return texto.toLowerCase().split("\n"); //Essa função vai quebrar o texto string recebido em paragrafos, com base na marcação de quebra de linha e além disso, também vai transformar todas letras para minúsculas

}


function limpaPalavras(palavra){ //Recebe palavra doverificaPalavrasDuplicadas
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ""); //Caso a palavra tenho algum desses caracteres especiais, substitui o caracter por nada
}

function verificaPalavrasDuplicadas(texto) { //Pede como parametro o texto
    const listaPalavras = texto.split(" "); //Divide toda a string em uma array 
    const resultado = {}; //cria um objeto chamado resultado
    
    listaPalavras.forEach(palavra => { //para cada elemento da array listaPalavras, recebe o elemento da array e salva como chave do objeto. Como obeto ele pega o valor da chave resultado e soma +1 
       
        if (palavra.length >= 3) { //Se a palavra for maior ou igual do que 3 letras, executa o codigo
        
            const palavraLimpa = limpaPalavras(palavra); // chama o limpador de palavras com palavra recebida

            resultado[palavra] = (resultado[palavra] || 0) + 1 // cria a chave palavra e o valor soma +1
        }
    })
    return(resultado);
}
