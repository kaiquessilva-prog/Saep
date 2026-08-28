# Sistema de Chamados Técnicos

## Sobre

Esse projeto foi feito para facilitar o controle de chamados de suporte técnico de uma empresa.

Com o sistema é possível fazer login, cadastrar usuários, cadastrar chamados, visualizar os chamados, alterar informações, filtrar e excluir chamados.

Os dados ficam salvos no banco de dados MySQL e o frontend se comunica com o banco através da API.

## Tecnologias

* HTML
* CSS
* JavaScript
* Node.js
* Express
* MySQL
* Postman

## Banco de dados

Nome do banco:

```text
suporte_tecnico
```

Tabelas utilizadas:

```text
usuarios
chamados
```

A tabela `chamados` possui o campo `usuario_id`, que indica o usuário responsável pelo chamado.

## Como rodar

Primeiro, crie o banco `suporte_tecnico` no MySQL e execute o SQL do projeto.

Depois, abra o terminal na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Para iniciar o servidor:

```bash
node server.js
```

Depois abra o frontend pelo `index.html`.

## Rotas

### Usuários

```text
POST /usuarios
GET /usuarios
```

### Login

```text
POST /login
```

### Chamados

```text
GET /chamados
GET /chamados/:id
POST /chamados
PUT /chamados/:id
DELETE /chamados/:id
```

### Filtros

```text
GET /chamados?status=aberto
GET /chamados?prioridade=alta
```

## O que o sistema faz

* Login de usuário
* Cadastro de usuários
* Cadastro de chamados
* Lista de chamados
* Atualização de chamados
* Exclusão de chamados
* Filtro por status
* Filtro por prioridade
* Dashboard com os indicadores
* Validação dos campos
* Mensagens de erro
* Dados salvos no MySQL

## Testes

Os testes da API foram feitos pelo Postman usando requisições GET, POST, PUT e DELETE.

Exemplos:

```text
GET /chamados
POST /chamados
PUT /chamados/1
DELETE /chamados/1
```

## Estrutura

```text
suporte_tecnico/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── database/
│   └── server.js
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
│
└── README.md
```

## Objetivo

O objetivo é ter um sistema simples para cadastrar e acompanhar chamados técnicos, usando frontend, API, backend e banco de dados.
