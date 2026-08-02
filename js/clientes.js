/*
Desenvolvedores:
• Gabriel Rodrigo Marques Duglokinski
• Mateus Veiga
• Raíssa Rebés Rossatto
• Vinícius Ferraz da Silva

POLO: Novo Hamburgo
*/

const CHAVE_CLIENTES = 'clientes';

const dadosIniciaisClientes = [
    { id: 1, nome: "Carlos Eduardo Silva", email: "carlos.silva@email.com", telefone: "(51) 99888-1122", cidade: "Novo Hamburgo" },
    { id: 2, nome: "Mariana Souza Rossi", email: "mariana.rossi@email.com", telefone: "(51) 98777-3344", cidade: "São Leopoldo" },
    { id: 3, nome: "Roberto Mendes Cruz", email: "roberto.cruz@email.com", telefone: "(51) 99666-5566", cidade: "Porto Alegre" }
];

function obterClientes() {
    const dados = localStorage.getItem(CHAVE_CLIENTES);
    if (!dados) {
        localStorage.setItem(CHAVE_CLIENTES, JSON.stringify(dadosIniciaisClientes));
        return dadosIniciaisClientes;
    }
    return JSON.parse(dados);
}

function salvarClientes(lista) {
    localStorage.setItem(CHAVE_CLIENTES, JSON.stringify(lista));
}

function obterClientePorId(id) {
    return obterClientes().find(c => c.id === parseInt(id));
}

function salvarCliente(cliente) {
    const clientes = obterClientes();
    if (cliente.id) {
        const idx = clientes.findIndex(c => c.id === parseInt(cliente.id));
        if (idx !== -1) {
            clientes[idx] = { ...clientes[idx], ...cliente, id: parseInt(cliente.id) };
        }
    } else {
        const novoId = clientes.length > 0 ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
        cliente.id = novoId;
        clientes.push(cliente);
    }
    salvarClientes(clientes);
}

function excluirCliente(id) {
    const clientes = obterClientes().filter(c => c.id !== parseInt(id));
    salvarClientes(clientes);
}