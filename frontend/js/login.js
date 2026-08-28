const formulario = document.getElementById('loginForm');
const mensagem = document.getElementById('mensagem');

formulario.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();

    mensagem.textContent = '';

    if (!email || !senha) {
        mensagem.textContent = 'Preencha o e-mail e a senha.';
        return;
    }

    try {
        const resposta = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                senha
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent = dados.mensagem;
            return;
        }

        localStorage.setItem('usuario', JSON.stringify(dados.usuario));

        window.location.href = 'dashboard.html';

    } catch (erro) {
        mensagem.textContent = 'Não foi possível conectar com a API.';
    }
});