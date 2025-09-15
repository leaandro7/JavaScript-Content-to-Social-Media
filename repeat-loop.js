// 🔁 FOR: usado quando sabemos quantas vezes queremos repetir.
for (let i = 0; i < 5; i++) {
  console.log("Número: " + i);
}
// Saída: Número: 0 até Número: 4


// 🔁 WHILE: repete enquanto a condição for verdadeira.
let i = 0;
while (i < 5) {
  console.log("Contando: " + i);
  i++;
}
// Saída: Contando: 0 -> ... -> Contando: 4


// 🔁 DO...WHILE: executa pelo menos uma vez, mesmo que a condição seja falsa depois.
let j = 0;
do {
  console.log("Valor: " + j);
  j++;
} while (j < 3);
// Saída: Valor: 0 até Valor: 2


// 🔁 FOR...OF: percorre diretamente os valores de arrays ou iteráveis.
let frutas = ["maçã", "banana", "laranja"];
for (let fruta of frutas) {
  console.log(fruta);
}
// Saída: maçã, banana, laranja


// 🔁 FOR...IN: percorre as chaves (propriedades) de um objeto.
let pessoa = { nome: "Ana", idade: 25 };
for (let chave in pessoa) {
  console.log(chave + ": " + pessoa[chave]);
}
// Saída: nome: Ana, idade: 25


// 🛑 BREAK: interrompe completamente o laço quando a condição é atingida.
for (let i = 0; i < 5; i++) {
  if (i === 3) break;
  console.log(i); // Interrompe no 3
}


// ⏭️ CONTINUE: pula para a próxima repetição, ignorando o restante do bloco.
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  console.log(i); // Pula o 2
}
