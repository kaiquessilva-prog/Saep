const conexao = require('../database/conexao');

function criarUsuario(usuario, callback) {
    const sql = `
        insert into usuarios (nome, email, senha, perfil)
        values (?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [usuario.nome, usuario.email, usuario.senha, usuario.perfil],
        callback
    );
}

function listarUsuarios(callback) {
    const sql = 'select id, nome, email, perfil from usuarios';

    conexao.query(sql, callback);
}

function buscarPorEmail(email, callback) {
    const sql = 'select * from usuarios where email = ?';

    conexao.query(sql, [email], callback);
}

module.exports = {
    criarUsuario,
    listarUsuarios,
    buscarPorEmail
};