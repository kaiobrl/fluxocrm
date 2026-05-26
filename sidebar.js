/**
 * Carrega a sidebar dinamicamente em todas as páginas.
 */
async function loadSidebar() {
    const sidebarElement = document.getElementById('dynamic-sidebar');
    if (!sidebarElement) return;

    try {
        const response = await fetch('sidebar.html');
        const html = await response.text();
        sidebarElement.innerHTML = html;

        // Identifica a página atual para marcar o menu como ativo
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        const menuItems = sidebarElement.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            item.classList.add('slide-in');
            item.style.animationDelay = `${index * 0.05}s`;
            
            if (item.getAttribute('data-page') === currentPage) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Lógica de Logout
        const logoutBtn = sidebarElement.querySelector('#logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                if (confirm('Deseja realmente sair?')) {
                    const { error } = await supabaseClient.auth.signOut();
                    if (error) {
                        alert('Erro ao sair: ' + error.message);
                    } else {
                        window.location.href = 'login.html';
                    }
                }
            });
        }
    } catch (error) {
        console.error('Erro ao carregar a sidebar:', error);
    }
}

// Inicializa o carregamento quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', loadSidebar);
