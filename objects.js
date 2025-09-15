// Criando um objeto simples
const pessoa = {
  nome: "João",
  idade: 30,
  saudacao: function() {
    console.log("Olá! Meu nome é " + this.nome);
  }
};

// Acessando propriedades
console.log(pessoa.nome); // Saída: João
console.log(pessoa['idade']); // Saída: 30

// Chamando um método do objeto
pessoa.saudacao(); // Saída: Olá! Meu nome é João

// "Em JavaScript, objetos são usados para agrupar informações relacionadas dentro de uma única variável."