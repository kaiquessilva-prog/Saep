const chamadoModel = require('../models/chamadoModel');

const prioridades = ['baixa', 'média', 'alta'];
const statusPermitidos = ['aberto', 'em andamento', 'concluído'];

function listarChamados(req, res) {
    const { status, prioridade } = req.query;

    if (status && !statusPermitidos.includes(status)) {
        return res.status(400).json({
            mensagem: 'Status inválido'
        });
    }

    if (prioridade && !prioridades.includes(prioridade)) {
        return res.status(400).json({
            mensagem: 'Prioridade inválida'
        });
    }

    chamadoModel.listarChamados(
        { status, prioridade },
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json({
                    mensagem: 'Erro de banco de dados'
                });
            }

            res.status(200).json(resultados);
        }
    );
}

function buscarChamado(req, res) {
    const { id } = req.params;

    chamadoModel.buscarChamado(id, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro de banco de dados'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Chamado não encontrado'
            });
        }

        res.status(200).json(resultados[0]);
    });
}

function criarChamado(req, res) {
    const {
        titulo,
        descricao,
        categoria,
        prioridade,
        usuario_id
    } = req.body;

    if (!titulo || !descricao || !categoria || !prioridade || !usuario_id) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios'
        });
    }

    if (!prioridades.includes(prioridade)) {
        return res.status(400).json({
            mensagem: 'Prioridade inválida'
        });
    }

    chamadoModel.criarChamado(
        {
            titulo,
            descricao,
            categoria,
            prioridade,
            usuario_id
        },
        (erro, resultado) => {
            if (erro) {
                if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
                    return res.status(404).json({
                        mensagem: 'Usuário responsável não encontrado'
                    });
                }

                return res.status(500).json({
                    mensagem: 'Erro ao cadastrar chamado'
                });
            }

            res.status(201).json({
                mensagem: 'Chamado cadastrado com sucesso',
                id: resultado.insertId
            });
        }
    );
}

function atualizarChamado(req, res) {
    const { id } = req.params;
    const { prioridade, status } = req.body;

    if (!prioridade || !status) {
        return res.status(400).json({
            mensagem: 'Prioridade e status são obrigatórios'
        });
    }

    if (!prioridades.includes(prioridade)) {
        return res.status(400).json({
            mensagem: 'Prioridade inválida'
        });
    }

    if (!statusPermitidos.includes(status)) {
        return res.status(400).json({
            mensagem: 'Status inválido'
        });
    }

    chamadoModel.buscarChamado(id, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro de banco de dados'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Chamado não encontrado'
            });
        }

        chamadoModel.atualizarChamado(
            id,
            { prioridade, status },
            (erro) => {
                if (erro) {
                    return res.status(500).json({
                        mensagem: 'Erro ao atualizar chamado'
                    });
                }

                res.status(200).json({
                    mensagem: 'Chamado atualizado com sucesso'
                });
            }
        );
    });
}

function excluirChamado(req, res) {
    const { id } = req.params;

    chamadoModel.buscarChamado(id, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro de banco de dados'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Chamado não encontrado'
            });
        }

        chamadoModel.excluirChamado(id, (erro) => {
            if (erro) {
                return res.status(500).json({
                    mensagem: 'Erro ao excluir chamado'
                });
            }

            res.status(200).json({
                mensagem: 'Chamado excluído com sucesso'
            });
        });
    });
}

module.exports = {
    listarChamados,
    buscarChamado,
    criarChamado,
    atualizarChamado,
    excluirChamado
};