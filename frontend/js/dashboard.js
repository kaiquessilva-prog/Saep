const API = 'http://localhost:3000';

const usuario = JSON.parse(localStorage.getItem('usuario'));

if (!usuario) {
    window.location.href = 'login.html';
}

document.getElementById('usuarioLogado').textContent =
    `Olá, ${usuario.nome}`;

async function carregarUsuarios() {
    try {
        const resposta = await fetch(`${API}/usuarios`);
        const usuarios = await resposta.json();

        const select = document.getElementById('usuarioResponsavel');

        select.innerHTML =
            '<option value="">Selecione o responsável</option>';

        usuarios.forEach((usuario) => {
            const option = document.createElement('option');

            option.value = usuario.id;
            option.textContent = usuario.nome;

            select.appendChild(option);
        });

    } catch (erro) {
        console.log('Erro ao carregar usuários');
    }
}

async function carregarChamados() {
    const status = document.getElementById('filtroStatus').value;
    const prioridade = document.getElementById('filtroPrioridade').value;

    let url = `${API}/chamados`;

    const parametros = [];

    if (status) {
        parametros.push(`status=${encodeURIComponent(status)}`);
    }

    if (prioridade) {
        parametros.push(`prioridade=${encodeURIComponent(prioridade)}`);
    }

    if (parametros.length > 0) {
        url += '?' + parametros.join('&');
    }

    try {
        const resposta = await fetch(url);
        const chamados = await resposta.json();

        const tabela = document.getElementById('tabelaChamados');

        tabela.innerHTML = '';

        chamados.forEach((chamado) => {

            const linha = document.createElement('tr');

            linha.innerHTML = `
                <td>${chamado.id}</td>
                <td>${chamado.titulo}</td>
                <td>${chamado.categoria}</td>
                <td>${chamado.prioridade}</td>
                <td>${chamado.status}</td>
                <td>${chamado.responsavel}</td>
                <td>${new Date(chamado.data_criacao).toLocaleDateString('pt-BR')}</td>
                <td>
                    <button
                        class="acao editar"
                        onclick="editarChamado(${chamado.id}, '${chamado.prioridade}', '${chamado.status}')">
                        Editar
                    </button>

                    <button
                        class="acao excluir"
                        onclick="excluirChamado(${chamado.id})">
                        Excluir
                    </button>
                </td>
            `;

            tabela.appendChild(linha);
        });

        atualizarIndicadores(chamados);

    } catch (erro) {
        console.log('Erro ao carregar chamados');
    }
}

async function atualizarIndicadores() {
    try {
        const resposta = await fetch(`${API}/chamados`);
        const chamados = await resposta.json();

        const abertos = chamados.filter(
            chamado => chamado.status === 'aberto'
        ).length;

        const andamento = chamados.filter(
            chamado => chamado.status === 'em andamento'
        ).length;

        const concluidos = chamados.filter(
            chamado => chamado.status === 'concluído'
        ).length;

        document.getElementById('abertos').textContent = abertos;
        document.getElementById('andamento').textContent = andamento;
        document.getElementById('concluidos').textContent = concluidos;
        document.getElementById('total').textContent = chamados.length;

    } catch (erro) {
        console.log('Erro ao atualizar indicadores');
    }
}

document.getElementById('chamadoForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const titulo = document.getElementById('titulo').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
    const categoria = document.getElementById('categoria').value.trim();
    const prioridade = document.getElementById('prioridade').value;
    const usuario_id = document.getElementById('usuarioResponsavel').value;

    const mensagem = document.getElementById('mensagemCadastro');

    if (!titulo || !descricao || !categoria || !prioridade || !usuario_id) {
        mensagem.textContent = 'Preencha todos os campos.';
        return;
    }

    try {
        const resposta = await fetch(`${API}/chamados`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                titulo,
                descricao,
                categoria,
                prioridade,
                usuario_id
            })
        });

        const dados = await resposta.json();

        mensagem.textContent = dados.mensagem;

        if (resposta.ok) {
            document.getElementById('chamadoForm').reset();
            await carregarChamados();
        }

    } catch (erro) {
        mensagem.textContent = 'Erro ao cadastrar chamado.';
    }
});

async function editarChamado(id, prioridadeAtual, statusAtual) {

    const prioridade = prompt(
        'Digite a prioridade: baixa, média ou alta',
        prioridadeAtual
    );

    if (!prioridade) {
        return;
    }

    const status = prompt(
        'Digite o status: aberto, em andamento ou concluído',
        statusAtual
    );

    if (!status) {
        return;
    }

    try {
        const resposta = await fetch(`${API}/chamados/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prioridade,
                status
            })
        });

        const dados = await resposta.json();

        alert(dados.mensagem);

        if (resposta.ok) {
            carregarChamados();
        }

    } catch (erro) {
        alert('Erro ao atualizar chamado.');
    }
}

async function excluirChamado(id) {

    const confirmar = confirm(
        'Tem certeza que deseja excluir este chamado?'
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API}/chamados/${id}`, {
            method: 'DELETE'
        });

        const dados = await resposta.json();

        alert(dados.mensagem);

        if (resposta.ok) {
            carregarChamados();
        }

    } catch (erro) {
        alert('Erro ao excluir chamado.');
    }
}

document.getElementById('btnFiltrar').addEventListener('click', () => {
    carregarChamados();
});

document.getElementById('btnSair').addEventListener('click', () => {
    localStorage.removeItem('usuario');
    window.location.href = 'login.html';
});

carregarUsuarios();
carregarChamados();