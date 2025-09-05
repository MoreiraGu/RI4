class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    get pegarTelefone() {
        return `(${this.ddd}) ${this.numero}`;
    }
}

class Endereco {
    constructor(rua, numero, cidade, estado) {
        this.rua = rua;
        this.numero = numero;
        this.cidade = cidade;
        this.estado = estado;
    }

    get pegarEndereco() {
        return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}`;
    }
}

class Cliente {
    #cpf;
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.endereco = endereco;
        this.telefones = new Set();
        this.#cpf = cpf;
    }

    get pegarCpf() {
        return this.#cpf;
    }

    get nomeMaiusculo() {
        return this.nome.toUpperCase();
    }

    get nomeMinusculo() {
        return this.nome.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }
}

class Empresa {
    #cnpj;
    constructor(nome, cnpj, endereco) {
        this.nome = nome;
        this.endereco = endereco;
        this.telefones = new Set();
        this.clientes = new Set();
        this.#cnpj = cnpj;
    }

    get pegarCnpj() {
        return this.#cnpj;
    }

    get nomeMaiusculo() {
        return this.nome.toUpperCase();
    }

    get nomeMinusculo() {
        return this.nome.toLowerCase();
    }

    addTelefone(telefone) {
        this.telefones.add(telefone);
    }

    addCliente(cliente) {
        this.clientes.add(cliente);
    }

    detalhe() {
        let descricao = `Razão Social: ${this.nome}\nCNPJ: ${this.#cnpj}\nEndereço: ${this.endereco.pegarEndereco}\n`;
        descricao += "------------------------\n";
        this.clientes.forEach(cliente => {
            descricao += `Nome: ${cliente.nome}\n`;
            descricao += `CPF: ${cliente.pegarCpf}\n`;
            descricao += `Endereço: ${cliente.endereco.pegarEndereco}\n`;
            cliente.telefones.forEach(tel => {
                descricao += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
            });
            descricao += "------------------------\n";
        });
        return descricao;
    }
}

export {Empresa, Telefone, Cliente, Endereco}