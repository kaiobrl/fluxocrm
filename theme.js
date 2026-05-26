/**
 * Gerenciamento de Tema (Claro/Escuro)
 */

function initTheme() {
    const themeBtn = document.querySelector('.fa-moon')?.parentElement || document.querySelector('.fa-sun')?.parentElement;
    const html = document.documentElement;
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Aplica o tema salvo
    html.setAttribute('data-theme', currentTheme);
    updateIcon(currentTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const newTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcon(newTheme);
        });
    }
}

function updateIcon(theme) {
    const icon = document.querySelector('.top-actions .fa-moon, .top-actions .fa-sun');
    if (icon) {
        if (theme === 'light') {
            icon.classList.remove('fa-moon', 'fa-regular');
            icon.classList.add('fa-sun', 'fa-solid');
        } else {
            icon.classList.remove('fa-sun', 'fa-solid');
            icon.classList.add('fa-moon', 'fa-regular');
        }
    }
}

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', initTheme);
