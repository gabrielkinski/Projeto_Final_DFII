# Sistema Administrativo - E-Commerce Celulares

Projeto final desenvolvido para a disciplina de **Desenvolvimento Front-End II** do curso de Tecnólogo em Sistemas para Internet (TSI) - **IFSUL** (Polo Novo Hamburgo).

---

## Site hospedado na plataforma RENDER em:
https://projeto-final-dfii.onrender.com/

## 📌 Sobre o Projeto

Aplicação web desenvolvida com **HTML5**, **Bootstrap 5** e **JavaScript Vanilla**, com persistência de dados em **LocalStorage**. O sistema disponibiliza um painel administrativo completo para a gestão de 3 entidades fundamentais de um e-commerce:

- 👥 **Clientes:** Cadastro, listagem, busca por nome, edição e exclusão.
- 📦 **Produtos:** Controle de estoque, preços, busca e manutenção do catálogo.
- 🛒 **Pedidos:** Acompanhamento de vendas, controle de quantidades, status de entrega e totais.

---

## 📁 Estrutura de Diretórios

```text
meu-projeto-web/
├── index.html            # Dashboard principal e navegação do sistema
├── readme.md             # Documentação do projeto
├── js/                   # Serviços de dados e manipulação do LocalStorage
│   ├── clientes.js
│   ├── produtos.js
│   └── pedidos.js
├── clientes/             # Módulo de Gestão de Clientes
│   ├── index.html        # Listagem e filtro de clientes
│   ├── cadastro.html     # Formulário de inclusão/edição
│   └── detalhe.html      # Visualização individual de dados
├── produtos/             # Módulo de Gestão de Produtos
│   ├── index.html        # Listagem e filtro de estoque
│   ├── cadastro.html     # Formulário de inclusão/edição
│   └── detalhe.html      # Visualização individual do produto
└── pedidos/              # Módulo de Gestão de Pedidos
    ├── index.html        # Listagem e acompanhamento de status
    ├── cadastro.html     # Emissão/edição de pedidos
    └── detalhe.html      # Detalhamento do pedido
```

---

## ⚙️ Como Executar o Projeto

Como o projeto é estático e executado inteiramente no navegador, basta abrir o arquivo `index.html` localizado na raiz do projeto em qualquer navegador web moderno.

---

## 👥 Desenvolvedores

- **Gabriel Rodrigo Marques Duglokinski**
- **Mateus Veiga**
- **Raíssa Rebés Rossatto**
- **Vinícius Ferraz da Silva**

**Instituição:** IFSUL - Instituto Federal Sul-rio-grandense  
**Curso:** Tecnólogo em Sistemas para Internet (TSI)  
**Disciplina:** Desenvolvimento Front-End II  
**Polo:** Novo Hamburgo