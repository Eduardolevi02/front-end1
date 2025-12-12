export function carregarDadosPerfil() {
    const nomePerfil = document.getElementById('nomePerfil');
    const emailPerfil = document.getElementById('emailPerfil');
    
    if (nomePerfil && emailPerfil) {
        const nome = localStorage.getItem('usuarioLogado') || '';
        const email = localStorage.getItem('emailLogado') || '';
        
        nomePerfil.value = nome;
        emailPerfil.value = email; 

        const displayNome = document.getElementById('displayNome');
        const displayEmail = document.getElementById('displayEmail');
        if(displayNome) displayNome.textContent = nome;
        if(displayEmail) displayEmail.textContent = email;
    }
}

export function inicializarEventosPerfil() {
    const formPerfil = document.getElementById('formPerfil');
    if (formPerfil) {
        formPerfil.addEventListener('submit', (e) => {
            e.preventDefault();
            const novoNome = document.getElementById('nomePerfil').value.trim();
            
            if (novoNome) {
                localStorage.setItem('usuarioLogado', novoNome);
                
                const displayNome = document.getElementById('displayNome');
                if(displayNome) displayNome.textContent = novoNome;
                
                alert('Nome alterado com sucesso!');
            } else {
                alert('O nome não pode ser vazio.');
            }
        });
    }

    const formSenha = document.getElementById('formSenha');
    if (formSenha) {
        formSenha.addEventListener('submit', (e) => {
            e.preventDefault();
            const novaSenha = document.getElementById('novaSenha').value;
            const confirmaNovaSenha = document.getElementById('confirmaNovaSenha').value;

            if (novaSenha.length < 6) {
                alert('A senha deve ter no mínimo 6 caracteres.');
                return;
            }

            if (novaSenha !== confirmaNovaSenha) {
                alert('As senhas não coincidem!');
                return;
            }

            localStorage.setItem('senha', novaSenha); 
            
            document.getElementById('novaSenha').value = '';
            document.getElementById('confirmaNovaSenha').value = '';
            
            alert('Senha alterada com sucesso! Você precisará usá-la no próximo login.');
        });
    }
}