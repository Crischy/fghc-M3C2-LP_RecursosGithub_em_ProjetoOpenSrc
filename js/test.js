
/* 
    01 - Verificar se um número inteiro é par ou ímpar
*/

const readline = require('readline');

const rl = readline.createInterface({

    input: process.stdin,
    output: process.stdout

});

rl.question('Introduz um número inteiro: ', (answer) => {

    const n = parseInt(answer, 10);               // passo 1

    if (isNaN(n)) {                               // passo 2 - verificação simples
        console.log('Não introduziste um número inteiro válido.');
    } else if (n % 2 === 0) {                     // passo 3
        console.log(`${n} é par.`);
    } else {
        console.log(`${n} é ímpar.`);
    }

    rl.close();

});


/* 
    02 - 
*/



/* 
    03 - 
*/



/* 
    04 - 
*/



/* 
    05 - 
*/

















