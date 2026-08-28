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


<img width="1289" height="852" alt="Captura de tela 2026-08-28 153946" src="https://github.com/user-attachments/assets/c5f2afca-428e-43c6-967e-7498dd404423" />

<img width="592" height="249" alt="Captura de tela 2026-08-28 160339" src="https://github.com/user-attachments/assets/dac6420f-bb48-4fb2-b50c-f1522b69137f" />

<img width="713" height="656" alt="Captura de tela 2026-08-28 160901" src="https://github.com/user-attachments/assets/e18db586-1861-4ea3-9b2c-50c9ab847b25" />

<img width="1898" height="984" alt="Captura de tela 2026-08-28 170603" src="https://github.com/user-attachments/assets/b88cdbf2-abec-4b2e-b790-0b7e39075bad" />

<img width="1898" height="984" alt="Captura de tela 2026-08-28 170603" src="https://github.com/user-attachments/assets/e51b2538-675b-4a98-b17b-c70d935492b4" />

<img width="296" height="402" alt="image" src="https://github.com/user-attachments/assets/2dadf064-31fe-42d1-b516-9c0350e70205" />



