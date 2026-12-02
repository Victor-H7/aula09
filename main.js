// só existe 151 pokemon
// o resto é frescura

// meus Pokemon

// 6 pokemon

// let nomePokemon1 = "Pikachu"
// let nomePokemon2 = "Squirtle"
// let nomePokemon3 = "Gengar"
// let nomePokemon4 ="Snorlax"
// let nomePokemon5 = "Alakazam"
// let nomePokemon6 = "Ponyta"

// let tipoPokemon1 = "Raio"
// let tipoPokemon2 = "Agua"
// let tipoPokemon3 = "Fantasma"
// let tipoPokemon4 = "Normal"
// let tipoPokemon5 = "Psipsiquico"
// let tipoPokemon6 = "Fogo"



let carro = {
    nome: "Porshe 911",
    tipo: "Esportivo",
    habilidade: "Rápido",
    cor: "Preto",
    valor: "1.000.000,00",
    apresentacao: function() {
        return `Dados carro \nNome: ${this.nome} \nTipo: ${this.tipo} \nHabilidade: ${this.habilidade} \nCor ${this.cor} \nValor: ${this.valor}`
    }
}

console.log(carro.apresentacao())