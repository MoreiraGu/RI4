import {Telefone, Endereco, Cliente, Empresa} from "gerson"

const enderecoEmpresa = new Endereco("Av. Paulista", 1500, "São Paulo", "SP");
const empresa = new Empresa("InovaTech", "12.345.678/0001-55", enderecoEmpresa);
empresa.addTelefone(new Telefone(11, "4002-8922"));
empresa.addTelefone(new Telefone(11, "98888-7777"));

const cliente1 = new Cliente("Ana Silva", "111.222.333-44", new Endereco("Rua das Flores", 10, "São Paulo", "SP"));
cliente1.adicionarTelefone(new Telefone(11, "98811-2233"));
cliente1.adicionarTelefone(new Telefone(11, "97722-3344"));

const cliente2 = new Cliente("Carlos Pereira", "222.333.444-55", new Endereco("Av. Brasil", 200, "Rio de Janeiro", "RJ"));
cliente2.adicionarTelefone(new Telefone(21, "98822-4455"));
cliente2.adicionarTelefone(new Telefone(21, "97733-5566"));

const cliente3 = new Cliente("Fernanda Souza", "333.444.555-66", new Endereco("Rua Afonso Pena", 50, "Belo Horizonte", "MG"));
cliente3.adicionarTelefone(new Telefone(31, "98833-6677"));
cliente3.adicionarTelefone(new Telefone(31, "97744-7788"));

const cliente4 = new Cliente("João Oliveira", "444.555.666-77", new Endereco("Rua XV de Novembro", 120, "Curitiba", "PR"));
cliente4.adicionarTelefone(new Telefone(41, "98844-8899"));
cliente4.adicionarTelefone(new Telefone(41, "97755-9900"));

const cliente5 = new Cliente("Mariana Costa", "555.666.777-88", new Endereco("Rua das Palmeiras", 300, "Florianópolis", "SC"));
cliente5.adicionarTelefone(new Telefone(48, "98855-1122"));
cliente5.adicionarTelefone(new Telefone(48, "97766-2233"));

empresa.addCliente(cliente1);
empresa.addCliente(cliente2);
empresa.addCliente(cliente3);
empresa.addCliente(cliente4);
empresa.addCliente(cliente5);

console.log(empresa.detalhe());