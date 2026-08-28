const usuarioModel = require('../models/usuarioModel');

function login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({
            mensagem: 'E-mail e senha são obrigatórios'
        });
    }

    usuarioModel.buscarPorEmail(email, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro de banco de dados'
            });
        }

        if (resultados.length === 0) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha inválidos'
            });
        }

        const usuario = resultados[0];

        if (usuario.senha !== senha) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha inválidos'
            });
        }

        res.status(200).json({
            mensagem: 'Usuário autenticado com sucesso',
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                perfil: usuario.perfil
            }
        });
    });
}

module.exports = {
    login
};