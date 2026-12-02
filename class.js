// criando classes 

//class = define oq ela vai criar, a base da criação dela

// camelCase = usa em variavel, função, objeto
// snake_case = usa em variavel
// PascalCase = 
// kebab-case = usa em arquivos, pastas

// uma variavel não pode começar com um numero


// nome
// idade
// profissao

class Pessoa{
    constructor (nomePessoa, idadePessoa, profissaoPessoa){
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
    }

    quemSouEu() {
        return `Oi, eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho como ${this.profissao}`
    }
    atualizarProfissao(novaProfissao){

        if(novaProfissao == ""){
            console.log("Por favor informe uma profissao valida")
            return false
        }
        this.profissao = novaProfissao
    }

    atualizarEndereco(lougradouro, nCasa){

        if(lougradouro != "" && nCasa >= 0) {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço não cadastrado, por favor revise !")
        }
    }

    imprimirEnderecoCadastrado () {
        return `Endereco do ${this.nome} \nRua: ${this.lougradouro} \nNº: ${this.nCasa}`
}
}

let pessoa1 = new Pessoa ("Victor", 24, "Encarregado Estoque")
let pessoa2 = new Pessoa ("Beatriz", 23, "Assistente Compras")


pessoa1.profissao = "Programador"
console.log(pessoa1.quemSouEu())


console.log(pessoa2.quemSouEu())
pessoa2.atualizarEndereco("Rua Idai", -6)

pessoa1.atualizarEndereco("Rua Jose", 24)
console.log (pessoa1.imprimirEnderecoCadastrado())