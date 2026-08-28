const conexao = require('../database/conexao');

function listarChamados(filtros, callback) {
    let sql = `
        select
            chamados.id,
            chamados.titulo,
            chamados.descricao,
            chamados.prioridade,
            chamados.status,
            chamados.categoria,
            chamados.usuario_id,
            chamados.data_criacao,
            usuarios.nome as responsavel
        from chamados
        inner join usuarios on chamados.usuario_id = usuarios.id
    `;

    const valores = [];
    const condicoes = [];

    if (filtros.status) {
        condicoes.push('chamados.status = ?');
        valores.push(filtros.status);
    }

    if (filtros.prioridade) {
        condicoes.push('chamados.prioridade = ?');
        valores.push(filtros.prioridade);
    }

    if (condicoes.length > 0) {
        sql += ' where ' + condicoes.join(' and ');
    }

    sql += ' order by chamados.id desc';

    conexao.query(sql, valores, callback);
}

function buscarChamado(id, callback) {
    const sql = `
        select
            chamados.id,
            chamados.titulo,
            chamados.descricao,
            chamados.prioridade,
            chamados.status,
            chamados.categoria,
            chamados.usuario_id,
            chamados.data_criacao,
            usuarios.nome as responsavel
        from chamados
        inner join usuarios on chamados.usuario_id = usuarios.id
        where chamados.id = ?
    `;

    conexao.query(sql, [id], callback);
}

function criarChamado(chamado, callback) {
    const sql = `
        insert into chamados
        (titulo, descricao, prioridade, status, categoria, usuario_id)
        values (?, ?, ?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [
            chamado.titulo,
            chamado.descricao,
            chamado.prioridade,
            'aberto',
            chamado.categoria,
            chamado.usuario_id
        ],
        callback
    );
}

function atualizarChamado(id, chamado, callback) {
    const sql = `
        update chamados
        set prioridade = ?, status = ?
        where id = ?
    `;

    conexao.query(
        sql,
        [chamado.prioridade, chamado.status, id],
        callback
    );
}

function excluirChamado(id, callback) {
    const sql = 'delete from chamados where id = ?';

    conexao.query(sql, [id], callback);
}

module.exports = {
    listarChamados,
    buscarChamado,
    criarChamado,
    atualizarChamado,
    excluirChamado
};