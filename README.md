# Prisma API 🚀

API REST para cadastro e consulta de usuários e perguntas, desenvolvida com TypeScript, Express, Prisma ORM e PostgreSQL.

## 🎓 Sobre o projeto

Projeto desenvolvido durante a trilha Fullstack da Rocketseat para praticar o uso do Prisma ORM em uma API Node.js, incluindo modelagem de dados, relacionamentos e operações de leitura e escrita.

## 🛠️ Tecnologias

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL

## 🧱 Modelagem

- **User**: possui nome e email único.
- **Question**: possui título, conteúdo, datas de criação e atualização, e pertence a um usuário.
- Um usuário pode ter várias perguntas.

## ✨ Funcionalidades

- Criar, listar e consultar usuários por ID.
- Criar, listar, atualizar e excluir perguntas.
- Filtrar perguntas pelo título, sem diferenciar maiúsculas e minúsculas.
- Popular o banco com usuários de exemplo usando o seed do Prisma.

## 🔗 Rotas

Base local: `http://localhost:3333`

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/users` | Lista os usuários |
| POST | `/users` | Cria um usuário |
| GET | `/users/:id` | Consulta um usuário pelo ID |
| GET | `/questions` | Lista as perguntas |
| GET | `/questions?title=Prisma` | Filtra perguntas pelo título |
| POST | `/questions` | Cria uma pergunta vinculada a um usuário |
| PUT | `/questions/:id` | Atualiza uma pergunta pelo ID |
| DELETE | `/questions/:id` | Exclui uma pergunta pelo ID |

## ▶️ Executando o projeto

Configure a variável `DATABASE_URL` no arquivo `.env` com a conexão do PostgreSQL. Em seguida, instale as dependências e aplique as migrations:

```bash
npm install
npx prisma migrate dev
```

Para iniciar a API:

```bash
npm run dev
```

## 🌱 Dados de exemplo

O seed cadastra usuários fictícios com emails de domínio reservado para testes:

```bash
npx prisma db seed
```
