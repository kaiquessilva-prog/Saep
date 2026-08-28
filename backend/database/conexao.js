const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'suporte_tecnico'
});

conexao.connect((erro) => {
    if (erro) {
        console.log('Erro ao conectar com o banco:', erro.message);
        return;
    }

    console.log('Banco de dados conectado!');
});

module.exports = conexao;