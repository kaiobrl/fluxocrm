/**
 * Gerenciamento Global de Perfil e Configurações
 */

document.addEventListener('DOMContentLoaded', () => {
    const profileForm = document.getElementById('profile-form');
    
    // Dados padrão
    const defaultData = {
        name: 'Seu Nome',
        email: 'seu@email.com',
        photo: 'https://i.pravatar.cc/100'
    };

    // Carrega dados do localStorage ou usa padrão
    let userData = JSON.parse(localStorage.getItem('crm-user')) || defaultData;

    // Função para atualizar o perfil em toda a página
    function updateProfileUI() {
        const nameElements = document.querySelectorAll('.profile strong');
        const photoElements = document.querySelectorAll('.profile img');

        nameElements.forEach(el => el.textContent = userData.name);
        photoElements.forEach(el => el.src = userData.photo);

        // Se estiver na página de configurações, preenche o formulário
        const inputName = document.getElementById('user-display-name');
        const inputEmail = document.getElementById('user-email');
        const inputPhoto = document.getElementById('user-photo-url');

        if (inputName) inputName.value = userData.name;
        if (inputEmail) inputEmail.value = userData.email;
        if (inputPhoto) inputPhoto.value = userData.photo;
    }

    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();

            userData = {
                name: document.getElementById('user-display-name').value,
                email: document.getElementById('user-email').value,
                photo: document.getElementById('user-photo-url').value || defaultData.photo
            };

            localStorage.setItem('crm-user', JSON.stringify(userData));
            updateProfileUI();
            
            alert('Perfil atualizado com sucesso!');
        });
    }

    // Botão de Reset Total
    const resetBtn = document.getElementById('reset-all-data');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm('TEM CERTEZA? Todos os dados de clientes, projetos, finanças e tarefas serão apagados para sempre.')) {
                localStorage.clear();
                alert('Sistema zerado com sucesso! A página será recarregada.');
                window.location.href = 'index.html';
            }
        });
    }

    // Inicializa a UI
    updateProfileUI();
});
