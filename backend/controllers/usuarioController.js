const usuarioModel = require('../models/usuarioModel');

function criarUsuario(req, res) {
    const { nome, email, senha, perfil } = req.body;

    if (!nome || !email || !senha || !perfil) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios'
        });
    }

    usuarioModel.buscarPorEmail(email, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro de banco de dados'
            });
        }

        if (resultados.length > 0) {
            return res.status(409).json({
                mensagem: 'E-mail já cadastrado'
            });
        }

        usuarioModel.criarUsuario(
            { nome, email, senha, perfil },
            (erro, resultado) => {
                if (erro) {
                    return res.status(500).json({
                        mensagem: 'Erro ao cadastrar usuário'
                    });
                }

                res.status(201).json({
                    mensagem: 'Usuário cadastrado com sucesso',
                    id: resultado.insertId
                });
            }
        );
    });
}

function listarUsuarios(req, res) {
    usuarioModel.listarUsuarios((erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro de banco de dados'
            });
        }

        res.status(200).json(resultados);
    });
}

module.exports = {
    criarUsuario,
    listarUsuarios
};