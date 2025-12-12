const FUNC_EMAIL = "func@trocafacil.com";
const FUNC_SENHA = "123456"; 
const FUNC_NOME = "João Mecânico";

export function verificarSessaoFunc() {
    const path = window.location.pathname;
    const isLoginPage = path.includes('login_func');
    const funcLogado = localStorage.getItem('funcLogado') === 'true';

    if (!funcLogado && !isLoginPage) {
        window.location.href = 'login_func.html';
        return;
    }

    if (funcLogado) {
        const displayNome = document.getElementById('displayNomeFunc');
        const displayEmail = document.getElementById('displayEmailFunc');
        const avatarLetra = document.getElementById('avatarLetraFunc');
        const nome = localStorage.getItem('funcNome') || FUNC_NOME;
        const email = localStorage.getItem('funcEmail') || FUNC_EMAIL;
        
        if (displayNome) displayNome.textContent = nome;
        if (displayEmail) displayEmail.textContent = email;

        // Atualiza a letra inicial do avatar
        if (avatarLetra && nome) avatarLetra.textContent = nome.charAt(0).toUpperCase();
    }
}


export function inicializarEventosFunc() {
    const formLogin = document.getElementById('formLoginFunc');
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('emailFunc').value;
            const senha = document.getElementById('senhaFunc').value;

            if (email === FUNC_EMAIL && senha === FUNC_SENHA) {
                localStorage.setItem('funcLogado', 'true');
                localStorage.setItem('funcNome', FUNC_NOME);
                localStorage.setItem('funcEmail', FUNC_EMAIL);
                window.location.href = 'agenda_func.html';
            } else {
                alert('Credenciais de funcionário incorretas.');
            }
        });
    }

    const btnSair = document.getElementById('btnSairFunc');
    if (btnSair) {
        btnSair.addEventListener('click', () => {
            localStorage.removeItem('funcLogado');
            localStorage.removeItem('funcNome');
            localStorage.removeItem('funcEmail');
            window.location.href = 'login_func.html';
        });
    }
}

export function carregarAgendaFunc() {
    const listaDiv = document.getElementById('listaAgendamentosFunc');
    if (!listaDiv) return;

    const agendamentosStr = localStorage.getItem('agendamentos') || '[]';
    const agendamentos = JSON.parse(agendamentosStr);

    if (agendamentos.length === 0) {
        listaDiv.innerHTML = '<p>Nenhum agendamento encontrado.</p>';
        return;
    }

    agendamentos.sort((a, b) => new Date(a.data + 'T' + a.hora) - new Date(b.data + 'T' + b.hora));

    listaDiv.innerHTML = agendamentos.map(ag => {
        let statusCor = '#1a73e8'; // Pendente
        if (ag.status === 'Concluído') {
            statusCor = '#28a745';
        } else if (ag.status === 'Em Andamento') {
            statusCor = '#ffc107';
        } else if (ag.status === 'Cancelado') {
            statusCor = '#d93025';
        }
        
        const agendamentoId = ag.id || 0; 
        
        return `
            <div class="card" style="border-left: 5px solid ${statusCor}; margin-bottom: 15px;">
                <p><strong>🕒 Horário:</strong> ${ag.hora} em ${ag.data}</p>
                <p><strong>🚗 Veículo:</strong> ${ag.veiculo || 'N/A'}</p>
                <p><strong>⚙️ Serviço:</strong> ${ag.servico}</p>
                <p><strong>✅ Status:</strong> <span style="font-weight: bold; color: ${statusCor};">${ag.status || 'Pendente'}</span></p>
                <button onclick="window.location.href='servicos_func.html?id=${agendamentoId}'" class="btn-secondary" style="margin-top: 10px; background:#d93025; color: white;">Gerenciar Serviço</button>
            </div>
        `;
    }).join('');
}

/**
 * Helper: Extrai o ID do agendamento da URL.
 * @returns {string|null} ID do agendamento ou null.
 */
function getAgendamentoIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

export function carregarDetalhesAgendamento() {
    const id = getAgendamentoIdFromUrl();
    const detalhesDiv = document.getElementById('detalhesAgendamento');
    const infoAgendamentoDiv = document.getElementById('infoAgendamento');
    if (!id) {
        if(detalhesDiv) detalhesDiv.innerHTML = '<h2>ID do Agendamento não encontrado na URL.</h2>';
        return;
    }

    const agendamentosStr = localStorage.getItem('agendamentos') || '[]';
    const agendamentos = JSON.parse(agendamentosStr);
    const agendamento = agendamentos.find(ag => ag.id == id);

    if (!agendamento) {
        if(detalhesDiv) detalhesDiv.innerHTML = `<h2>Agendamento #${id} não encontrado.</h2>`;
        return;
    }
    
    document.getElementById('agendamentoIdDisplay').textContent = `#${agendamento.id}`;
    
    const statusAtualSpan = document.getElementById('statusAtual');
    let statusCor = '#1a73e8'; 
    if (agendamento.status === 'Concluído') {
        statusCor = '#28a745';
    } else if (agendamento.status === 'Em Andamento') {
        statusCor = '#ffc107';
    } else if (agendamento.status === 'Cancelado') {
        statusCor = '#d93025';
    }
    
    if (statusAtualSpan) {
        statusAtualSpan.textContent = agendamento.status || 'Pendente';
        statusAtualSpan.style.color = statusCor;
    }
    
    document.getElementById('veiculoInfo').textContent = agendamento.veiculo || 'N/A';
    document.getElementById('servicoInfo').textContent = agendamento.servico;
    document.getElementById('dataHoraInfo').textContent = `${agendamento.data} às ${agendamento.hora}`;
    
    const selectStatus = document.getElementById('novoStatus');
    if (selectStatus) {
        selectStatus.value = agendamento.status || 'Pendente';
    }
}

export function inicializarEventosServicos() {
    const form = document.getElementById('formAtualizarStatus');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = getAgendamentoIdFromUrl();
            const novoStatus = document.getElementById('novoStatus').value;

            if (!id || !novoStatus) {
                alert('Erro: ID ou Status inválido.');
                return;
            }

            const agendamentosStr = localStorage.getItem('agendamentos') || '[]';
            let agendamentos = JSON.parse(agendamentosStr);
            const index = agendamentos.findIndex(ag => ag.id == id);
            
            if (index !== -1) {
                agendamentos[index].status = novoStatus;

                localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
                
                alert(`Status do Agendamento #${id} atualizado para: ${novoStatus}`);
                carregarDetalhesAgendamento(); 
                
            } else {
                alert(`Erro: Agendamento #${id} não encontrado.`);
            }
        });
    }
}



document.addEventListener('DOMContentLoaded', () => {
    verificarSessaoFunc();
    inicializarEventosFunc();
    const isAgendaFuncPage = document.getElementById('listaAgendamentosFunc');
    const isServicosFuncPage = document.getElementById('formAtualizarStatus'); 

    if (isAgendaFuncPage) {
        carregarAgendaFunc();
    }
    
    if (isServicosFuncPage) {
        carregarDetalhesAgendamento();
        inicializarEventosServicos();
    }
});