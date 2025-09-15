// 1) Definindo uma função simples
function dizerOla() {
  console.log("Olá, mundo!");
}

// Chamando a função
dizerOla(); // Saída: Olá, mundo!


// 1.2) Função com parâmetros (entrada de dados)
function cumprimentar(nome) {
  console.log("Olá, " + nome + "!");
}

// Chamando a função com um argumento
cumprimentar("Maria"); // Saída: Olá, Maria!


// 3. Função que retorna um valor
function somar(a, b) {
  return a + b;
}

// Salvando o valor retornado em uma variável
let resultado = somar(3, 5);
console.log(resultado); // Saída: 8


// 4. Função anônima (sem nome) atribuída a uma variável
const multiplicar = function(x, y) {
  return x * y;
};

console.log(multiplicar(4, 2)); // Saída: 8


// 5. Arrow Function (função de seta - forma mais curta  e moderna)
const dividir = (a, b) => {
  return a / b;
};

console.log(dividir(10, 2)); // Saída: 5

// Se for só uma linha, pode ser ainda mais curta:
const dobro = x => x * 2;

console.log(dobro(6)); // Saída: 12


// Função tradicional (function nome())
// 👉 Ideal para declarações mais formais e permite ser "chamada" antes de ser definida no código (hoisting).

// Função com parâmetros
// 👉 Permite receber valores externos, tornando a função reutilizável com diferentes entradas.

// Função com return
// 👉 Retorna um valor para ser usado fora da função, em vez de apenas executar algo.

// Função anônima (const f = function() {})
// 👉 Não tem nome próprio e geralmente é usada para armazenar em variáveis ou passar como argumento.

// Arrow Function (const f = () => {})
// 👉 Sintaxe mais curta e moderna, ideal para funções simples, mas não possui seu próprio this.