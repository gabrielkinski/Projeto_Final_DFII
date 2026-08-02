/*
Desenvolvedores:
• Gabriel Rodrigo Marques Duglokinski
• Mateus Veiga
• Raíssa Rebés Rossatto
• Vinícius Ferraz da Silva

POLO: Novo Hamburgo
*/

const CHAVE_PRODUTOS = 'produtos';

const dadosIniciaisProdutos = [
    { id: 1, marca: "Apple", modelo: "iPhone 15 Pro", preco: 6500, estoque: 8 },
    { id: 2, marca: "Samsung", modelo: "Galaxy S24 Ultra", preco: 5800, estoque: 12 },
    { id: 3, marca: "Xiaomi", modelo: "Redmi Note 13 Pro", preco: 1800, estoque: 25 }
];

function obterProdutos() {
    const dados = localStorage.getItem(CHAVE_PRODUTOS);
    if (!dados) {
        localStorage.setItem(CHAVE_PRODUTOS, JSON.stringify(dadosIniciaisProdutos));
        return dadosIniciaisProdutos;
    }
    return JSON.parse(dados);
}

function salvarProdutos(lista) {
    localStorage.setItem(CHAVE_PRODUTOS, JSON.stringify(lista));
}

function obterProdutoPorId(id) {
    return obterProdutos().find(p => p.id === parseInt(id));
}

function salvarProduto(produto) {
    const produtos = obterProdutos();
    produto.preco = parseFloat(produto.preco);
    produto.estoque = parseInt(produto.estoque);
    if (produto.id) {
        const idx = produtos.findIndex(p => p.id === parseInt(produto.id));
        if (idx !== -1) {
            produtos[idx] = { ...produtos[idx], ...produto, id: parseInt(produto.id) };
        }
    } else {
        const novoId = produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1;
        produto.id = novoId;
        produtos.push(produto);
    }
    salvarProdutos(produtos);
}

function excluirProduto(id) {
    const produtos = obterProdutos().filter(p => p.id !== parseInt(id));
    salvarProdutos(produtos);
}