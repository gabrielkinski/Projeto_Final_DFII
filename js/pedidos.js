/*
Desenvolvedores:
• Gabriel Rodrigo Marques Duglokinski
• Mateus Veiga
• Raíssa Rebés Rossatto
• Vinícius Ferraz da Silva

POLO: Novo Hamburgo
*/

const CHAVE_PEDIDOS = 'pedidos';

const dadosIniciaisPedidos = [
    { id: 1, idCliente: 1, idProduto: 2, quantidade: 1, valorTotal: 5800, status: "Concluído" },
    { id: 2, idCliente: 2, idProduto: 3, quantidade: 2, valorTotal: 3600, status: "Em Processamento" },
    { id: 3, idCliente: 3, idProduto: 1, quantidade: 1, valorTotal: 6500, status: "Cancelado" }
];

function obterPedidos() {
    const dados = localStorage.getItem(CHAVE_PEDIDOS);
    if (!dados) {
        localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(dadosIniciaisPedidos));
        return dadosIniciaisPedidos;
    }
    return JSON.parse(dados);
}

function salvarPedidos(lista) {
    localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(lista));
}

function obterPedidoPorId(id) {
    return obterPedidos().find(p => p.id === parseInt(id));
}

function salvarPedido(pedido) {
    const pedidos = obterPedidos();
    pedido.idCliente = parseInt(pedido.idCliente);
    pedido.idProduto = parseInt(pedido.idProduto);
    pedido.quantidade = parseInt(pedido.quantidade);
    pedido.valorTotal = parseFloat(pedido.valorTotal);
    if (pedido.id) {
        const idx = pedidos.findIndex(p => p.id === parseInt(pedido.id));
        if (idx !== -1) {
            pedidos[idx] = { ...pedidos[idx], ...pedido, id: parseInt(pedido.id) };
        }
    } else {
        const novoId = pedidos.length > 0 ? Math.max(...pedidos.map(p => p.id)) + 1 : 1;
        pedido.id = novoId;
        pedidos.push(pedido);
    }
    salvarPedidos(pedidos);
}

function excluirPedido(id) {
    const pedidos = obterPedidos().filter(p => p.id !== parseInt(id));
    salvarPedidos(pedidos);
}