import fs from "fs"; //Novo jeito de usar
import path from "path";
import { contaPalavras } from "./index.js"; // importa a funcao contapalavras do index
import { montaSaidaArquivo } from "./helpers.js";
import { Command } from "commander"; // Importa a classe principal da biblioteca commander
import chalk from "chalk";

// Inicializa uma nova instância do comando que representa o seu programa
const program = new Command();

program
    // Define a versão do seu script (aparece quando o usuário digita --version ou -V)
    .version("0.0.1")
    
    // Configura uma opção de entrada:
    // "-t" é o atalho, "--texto" é o nome longo. 
    // "<string>" indica que um valor de texto é obrigatório após a flag.
    .option("-t, --texto <string>", "caminho do texto a ser processado")
    
    // Configura a opção de destino onde o resultado será salvo
    .option("-d, --destino <string>", "caminho da pasta onde salvar o arquivo de resultados")
    
    // Define a ação que será executada quando o programa rodar
    .action((options) => {
        // Faz uma "desestruturação" para extrair os valores de texto e destino do objeto options
        const { texto, destino } = options;

        // Validação: Verifica se algum dos dois campos obrigatórios está faltando (null/undefined)
        if (!texto || !destino) {
            // Exibe uma mensagem de erro amigável ao usuário
            console.error(chalk.red("Erro: Favor inserir caminho de origem e destino"));
            
            // Exibe automaticamente o menu de ajuda explicando como usar as flags
            program.help();
            
            // Interrompe a execução para não tentar processar arquivos inexistentes
            return;
        }
        
        const caminhoTexto = path.resolve(texto);
        const caminhoDestino = path.resolve(destino);

        try {

            processaArquivo(caminhoTexto, caminhoDestino)
            console.log(chalk.green("Texto processado com sucesso"));

        } catch (erro){
            console.log("erro:", erro)
        }

        // A partir daqui, você chamaria suas funções de leitura e escrita:
        // Ex: processaArquivo(texto, destino);
    });

    program.parse(process.argv);

// const caminhoArquivo = process.argv;
// const link = caminhoArquivo[2]; //Pega o texto que quer ser lido com o index 2
// const endereco = caminhoArquivo[3]; //Local que deve ser inserido no terminal para indicar o endereco onde vai ser salvo o txt


function processaArquivo(texto, destino){
    
    fs.readFile(texto, "utf-8", (error, conteudotexto) => { //transforma o texto em string e chama a funcão verificaPalavras com o text da string gerada
    
        try {
            if (error) throw error //Se tiver error, o trhow manda para o catch
            //contaPalavras(text); //Chama a função
    
            const resultado = contaPalavras(conteudotexto); //Chama a funcao de conta palavras do index e salva o resultado na var resultado
            criaSalvaArquivos(resultado, destino); //chama a funcao de criar arquivos informando o resultado e o indereco
    
        } catch(error) { //Recebe e faz o tratamento do erro
            if (error.code === "ENOENT") console.log("Erro no caminho do arquivo");
                else console.log("Erro desconhecido");   
        }
       
    })
}

//  fs.readFile(link, "utf-8", (error, text) => { //transforma o texto em string e chama a funcão verificaPalavras com o text da string gerada
    
//         try {
//             if (error) throw error //Se tiver error, o trhow manda para o catch
//             //contaPalavras(text); //Chama a função
    
//             const resultado = contaPalavras(text); //Chama a funcao de conta palavras do index e salva o resultado na var resultado
//             criaSalvaArquivos(resultado, endereco); //chama a funcao de criar arquivos informando o resultado e o indereco
    
//         } catch(error) { //Recebe e faz o tratamento do erro
//             if (error.code === "ENOENT") console.log("Erro no caminho do arquivo");
//                 else console.log("Erro desconhecido");   
//         }
       
// })


async function criaSalvaArquivos(listaPalavras, endereco){ //recebe as palavras repetidas obtidas da fun contapalavras e o endereco //async determina que é uma função assincrono 

    const arquivoNovo = `${endereco}/resultado.txt`; //coloca o arquivo.txtr que vai ser criado
    //const textoPalavras = JSON.stringify(listaPalavras); // transforma o resultado em json string
    const textoPalavras = montaSaidaArquivo(listaPalavras) //substitui o json para string, pois vai chamar a função que ja faz semelhante 

    try {

        await fs.promises.writeFile(arquivoNovo, textoPalavras); //escreve o arquivo com o endereco do arquivo novo e as palavras em json string //await da procedimento ao async 
        console.log("Arquivo criado");
 
    } catch(erro) {
        console.error("Ocorreu um erro:", erro.message);
    }
}

// function criaSalvaArquivos(listaPalavras, endereco){ //recebe as palavras repetidas obtidas da fun contapalavras e o endereco 

//     const arquivoNovo = `${endereco}/resultado.txt`; //coloca o arquivo.txtr que vai ser criado
//     //const textoPalavras = JSON.stringify(listaPalavras); // transforma o resultado em json string
    

//     fs.promises.writeFile(arquivoNovo, textoPalavras)
//         .then(() => { //Modelo antigo para transformar a função em assincrona.
//             console.log("Arquivo criado");
//         })
//         .catch((erro) => {
//             console.error("Ocorreu um erro:", erro.message);
//         })
//         .finally(() => console.log("Operacao concluida")) //Finaliza a funcão 

// }