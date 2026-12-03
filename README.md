# 🍽️ API Restaurant

API REST para gerenciar produtos, mesas, sessões de atendimento e pedidos de um restaurante. O projeto usa TypeScript, Express, Knex e SQLite.

## 🎓 Sobre o projeto

Este projeto foi desenvolvido por mim durante a **Trilha FULLSTACK da Rocketseat**, como prática de construção de APIs com Node.js, TypeScript, Express, banco de dados relacional e validação de dados.

## ✨ Funcionalidades

- Cadastro, consulta, atualização e remoção de produtos.
- Listagem das mesas cadastradas.
- Abertura, consulta e encerramento de sessões de mesa.
- Bloqueio de uma nova sessão quando a mesa já possui uma sessão aberta.
- Criação de pedidos vinculados a uma sessão aberta e a um produto existente.
- Consulta dos pedidos de uma sessão, com total por item.
- Consulta do total consumido e da quantidade de itens de uma sessão.
- Validação dos dados recebidos com Zod.

## 🧰 Tecnologias

- **Node.js** e **TypeScript**
- **Express** para as rotas HTTP
- **Knex** para consultas e migrations
- **SQLite** para persistência local
- **Zod** para validação dos dados
- **tsx** para executar TypeScript durante o desenvolvimento

## 🚀 Como executar

Pré-requisito: Node.js e npm instalados.

```bash
npm install
npm run knex -- migrate:latest
npm run knex -- seed:run
npm run dev
```

O servidor inicia em `http://localhost:3333`. O banco SQLite é criado em `src/database/database.db`.

Os seeds inserem cinco mesas e os produtos de exemplo listados abaixo. Cada seed limpa os registros da tabela correspondente antes de inserir esses dados novamente.

### ⚠️ Banco local com migrations antigas

O Knex não altera uma tabela que já foi criada quando você edita o arquivo de uma migration que já foi executada. Se a tabela `orders` do banco local foi criada apontando para `table_sessions` (nome antigo), recrie/corrija essa tabela ou crie uma nova migration corretiva antes de testar pedidos. A migration atual relaciona os pedidos a `tables_sessions`.

## 🌐 API

Todas as rotas usam como base `http://localhost:3333` e recebem JSON quando há corpo na requisição.

### Produtos

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/products` | Lista produtos; aceita o filtro opcional `?name=texto`. |
| `POST` | `/products` | Cadastra um produto. |
| `PUT` | `/products/:id` | Atualiza nome e preço de um produto. |
| `DELETE` | `/products/:id` | Remove um produto. |

Exemplo de corpo para criar ou atualizar:

```json
{
  "name": "Nhoque quatro queijos",
  "price": 45
}
```

O nome precisa ter pelo menos seis caracteres e o preço deve ser maior que zero.

### Mesas

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/tables` | Lista as mesas cadastradas. |

### Sessões de mesa

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/tables-sessions` | Lista as sessões de mesa. |
| `POST` | `/tables-sessions` | Abre uma sessão para uma mesa. |
| `PATCH` | `/tables-sessions/:id` | Encerra uma sessão aberta. |

Exemplo de corpo para abrir uma sessão:

```json
{
  "table_id": 1
}
```

### Pedidos

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/orders` | Cria um pedido para uma sessão aberta. |
| `GET` | `/orders/table-session/:table_session_id` | Lista os pedidos da sessão, incluindo o total de cada item. |
| `GET` | `/orders/table-session/:table_session_id/total` | Retorna o valor total e a quantidade de itens da sessão. |

Exemplo de corpo para criar um pedido:

```json
{
  "table_session_id": 1,
  "product_id": 1,
  "quantity": 2
}
```

O preço do pedido é obtido do produto cadastrado e armazenado junto ao pedido. A sessão precisa existir e estar aberta; o produto também precisa existir.

### Respostas de erro

- Erros de validação do Zod retornam `400` com a mensagem `Validation Error` e os detalhes dos campos.
- Erros de regra de negócio (`AppError`) retornam `400` com uma mensagem.
- Erros não tratados retornam `500` com a mensagem do erro.

## 🗃️ Banco de dados

| Tabela | Dados principais |
| --- | --- |
| `products` | Nome, preço e timestamps de criação/atualização. |
| `tables` | Número da mesa e timestamps de criação/atualização. |
| `tables_sessions` | Mesa relacionada, horário de abertura e horário de encerramento. |
| `orders` | Sessão, produto, quantidade, preço registrado e timestamps. |

As tabelas `orders` e `tables_sessions` usam chaves estrangeiras para relacionar pedidos a sessões, sessões a mesas e pedidos a produtos. O Knex ativa a verificação de chaves estrangeiras no SQLite.

### Dados inseridos pelos seeds

O seed de mesas cria as mesas **1, 2, 3, 4 e 5**. O seed de produtos cria:

| Produto | Preço |
| --- | ---: |
| Nhoque quatro queijos | R$ 45,00 |
| Isca de frango | R$ 60,00 |
| Tilápia com alcaparras | R$ 100,00 |
| Bolinho de mandioca | R$ 75,00 |
| Escondidinho de carne de sol | R$ 65,00 |
| Porção de batatas fritas | R$ 40,00 |
| Executivo de frango grelhado | R$ 30,00 |
| Executivo de tilápia grelhada | R$ 39,00 |
| Caldo de palmito | R$ 30,00 |
| Refrigerante 350ml | R$ 7,50 |
| Suco de laranja 440ml | R$ 10,00 |

## 📁 Estrutura do projeto

```text
src/
├── controllers/       # Regras das requisições HTTP
├── database/
│   ├── migrations/    # Criação e alteração das tabelas
│   ├── seeds/         # Dados iniciais para desenvolvimento
│   └── types/         # Tipos das entidades persistidas
├── middlewares/       # Tratamento centralizado de erros
├── routes/            # Rotas da API
└── utils/             # Classes e utilitários compartilhados
```

## 👤 Autor

**João Pedro Beltran** — estudante da Trilha FULLSTACK da Rocketseat.

## 📄 Licença

Este projeto está sob a licença **ISC**.
