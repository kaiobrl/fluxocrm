/**
 * Lógica de Geração de Relatórios
 */

document.addEventListener('DOMContentLoaded', () => {
    // Seletores de UI
    const totalClientsEl = document.getElementById('rep-total-clients');
    const completedProjectsEl = document.getElementById('rep-completed-projects');
    const totalRevenueEl = document.getElementById('rep-total-revenue');

    // Carregar dados
    const clients = JSON.parse(localStorage.getItem('crm-clients')) || [];
    const projects = JSON.parse(localStorage.getItem('crm-projects')) || [];
    const finance = JSON.parse(localStorage.getItem('finance-data')) || { total: 0, revenue: [0,0,0,0,0,0] };
    const tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];

    // 1. Atualizar Números Rápidos
    if (totalClientsEl) totalClientsEl.textContent = clients.length;
    if (completedProjectsEl) {
        const completed = projects.filter(p => p.progress === 100).length;
        completedProjectsEl.textContent = completed;
    }
    if (totalRevenueEl) {
        totalRevenueEl.textContent = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            maximumFractionDigits: 0
        }).format(finance.total);
    }

    // 2. Gráfico de Distribuição de Projetos (Por Categoria)
    const projectCtx = document.getElementById('projectsTypeChart');
    if (projectCtx) {
        const tags = projects.map(p => p.tag);
        const counts = {
            'tag-ui': tags.filter(t => t === 'tag-ui').length,
            'tag-dev': tags.filter(t => t === 'tag-dev').length,
            'tag-front': tags.filter(t => t === 'tag-front').length
        };

        new Chart(projectCtx, {
            type: 'doughnut',
            data: {
                labels: ['UI Design', 'Desenvolvimento', 'Front-End'],
                datasets: [{
                    data: [counts['tag-ui'], counts['tag-dev'], counts['tag-front']],
                    backgroundColor: ['#3b82f6', '#8b5cf6', '#22c55e'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom', labels: { color: '#94a3b8' } }
                }
            }
        });
    }

    // 3. Gráfico de Status de Tarefas
    const taskCtx = document.getElementById('tasksStatusChart');
    if (taskCtx) {
        const statuses = tasks.map(t => t.status);
        const counts = {
            'todo': statuses.filter(s => s === 'todo').length,
            'inprogress': statuses.filter(s => s === 'inprogress').length,
            'done': statuses.filter(s => s === 'done').length
        };

        new Chart(taskCtx, {
            type: 'pie',
            data: {
                labels: ['A Fazer', 'Em Progresso', 'Concluído'],
                datasets: [{
                    data: [counts['todo'], counts['inprogress'], counts['done']],
                    backgroundColor: ['#f59e0b', '#3b82f6', '#22c55e'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom', labels: { color: '#94a3b8' } }
                }
            }
        });
    }
});
