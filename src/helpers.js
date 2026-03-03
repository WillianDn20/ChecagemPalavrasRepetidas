function filtraOcorrencias(paragrafo){ //Essa funcao verifica se as palavras repetidas são maiores do que 1, impedindo que palavras com utilizxadas apenas 1 vez aparecam no txt gerado
    return Object.keys(paragrafo).filter(chave => paragrafo[chave] > 1 )
}

function montaSaidaArquivo(listaPalavras) {
    let textoFinal = "";
    listaPalavras.forEach((paragrafo, indice) => { // O forEach percorre cada parágrafo processado (que vem como um objeto de contagem).
        const duplicadas = filtraOcorrencias(paragrafo).join(", "); // Chamamos a função e unimos o array resultante em uma única string separada por vírgulas.
        if(duplicadas.length > 0){ //se o paragrafo nao tiver nenhuma palavra repetida, ele não aparece no txt
            textoFinal += `Palavras duplicadas no parágrafo ${indice +1}: ${duplicadas}\n`
        }
    })
    return textoFinal;
}

export { montaSaidaArquivo }; 

