/**
 * DESAFIO FIZZBUZZ
 * Objetivo: Percorrer números de 1 a 100 e aplicar regras específicas:
 * 1. Se o número for divisível por 3 e 5 ao mesmo tempo -> Imprimir "FizzBuzz"
 * 2. Se for divisível apenas por 3 -> Imprimir "Fizz"
 * 3. Se for divisível apenas por 5 -> Imprimir "Buzz"
 * 4. Se não for nenhum dos casos -> Imprimir o próprio número
 */

function executarFizzBuzz() {
  for (let i = 1; i <= 100; i++) {
    // REGRA DE OURO: A condição mais específica (divisível pelos dois) vem PRIMEIRO.
    // O operador % (módulo) verifica se o resto da divisão é ZERO.
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    }

    // Se não for divisível pelos dois, testa apenas o 3
    else if (i % 3 === 0) {
      console.log("Fizz");
    }

    // Se não for o 3, testa apenas o 5
    else if (i % 5 === 0) {
      console.log("Buzz");
    }

    // Se não cair em nenhuma regra, imprime o número
    else {
      console.log(i);
    }
  }
}

// Chama a função para rodar o código
executarFizzBuzz();
