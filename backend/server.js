const express = require('express');
const cors = require('cors');

const usuarioRoutes = require('./routes/usuarioRoutes');
const chamadoRoutes = require('./routes/chamadoRoutes');
const loginRoutes = require('./routes/loginRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/usuarios', usuarioRoutes);
app.use('/chamados', chamadoRoutes);
app.use('/login', loginRoutes);

app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de Suporte Técnico funcionando!'
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});