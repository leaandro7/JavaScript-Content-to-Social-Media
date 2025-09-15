
// "Usamos if / else para executar diferentes blocos de código dependendo se uma condição é verdadeira ou falsa."
let idade = 18;

if (idade >= 18) {
  console.log("Você é maior de idade.");
} else {
  console.log("Você é menor de idade.");
}
// Saída: Você é maior de idade.


// "Serve para testar várias condições em sequência, executando apenas o bloco da primeira que for verdadeira."
let nota = 7;

if (nota >= 9) {
  console.log("Excelente!");
} else if (nota >= 6) {
  console.log("Aprovado.");
} else {
  console.log("Reprovado.");
}
// Saída: Aprovado.

// "O switch é ideal quando queremos comparar uma mesma variável com vários valores diferentes, de forma mais organizada."
let cor = "azul";

switch (cor) {
  case "vermelho":
    console.log("Cor quente");
    break;
  case "azul":
    console.log("Cor fria");
    break;
  default:
    console.log("Cor desconhecida");
}
// Saída: Cor fria


// "O operador ternário é uma forma curta de escrever um if / else, usado para decisões simples em uma única linha."
let hora = 10;

let saudacao = hora < 12 ? "Bom dia!" : "Boa tarde!";
console.log(saudacao);
// Saída: Bom dia!
