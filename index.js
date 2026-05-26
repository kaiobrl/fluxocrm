/**
 * Lógica Financeira e Gráficos
 */

document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('financeChart');
    const financeForm = document.getElementById('finance-form');
    const openModalBtn = document.getElementById('open-finance-modal');
    const closeModalBtn = document.getElementById('close-finance-modal');
    const modal = document.getElementById('finance-modal');
    const balanceDisplay = document.getElementById('total-balance');

    // Seletores do Dashboard
    const dashRevenue = document.getElementById('dash-revenue');
    const dashProjects = document.getElementById('dash-projects');
    const dashClients = document.getElementById('dash-clients');
    const dashTasks = document.getElementById('dash-tasks');
    const dashClientsList = document.getElementById('dash-clients-list');
    const dashTasksList = document.getElementById('dash-tasks-list');

    // Dados iniciais (zerados)
    let financeData = JSON.parse(localStorage.getItem('finance-data')) || {
        revenue: [0, 0, 0, 0, 0, 0],
        total: 0
    };

    let chart;

    function initFinance() {
        updateBalance();
        renderChart();
        updateDashboard();
        
        if (openModalBtn) {
            openModalBtn.addEventListener('click', () => modal.classList.add('active'));
        }
        
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
        }

        if (financeForm) {
            financeForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const value = parseFloat(document.getElementById('rev-value').value);
                const monthIndex = parseInt(document.getElementById('rev-month').value);
                
                // Atualiza os dados
                financeData.revenue[monthIndex] += value;
                financeData.total += value;
                
                // Salva e atualiza interface
                localStorage.setItem('finance-data', JSON.stringify(financeData));
                updateBalance();
                updateChart();
                
                financeForm.reset();
                modal.classList.remove('active');
            });
        }
    }

    function updateBalance() {
        if (balanceDisplay) {
            balanceDisplay.textContent = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(financeData.total);
        }
    }

    function updateDashboard() {
        // Atualiza números rápidos
        if (dashRevenue) {
            dashRevenue.textContent = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
                maximumFractionDigits: 0
            }).format(financeData.total);
        }

        const projects = JSON.parse(localStorage.getItem('crm-projects')) || [];
        if (dashProjects) dashProjects.textContent = projects.length;

        const clients = JSON.parse(localStorage.getItem('crm-clients')) || [];
        if (dashClients) dashClients.textContent = clients.length;

        const tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];
        if (dashTasks) dashTasks.textContent = tasks.length;

        // Lista de Clientes Recentes (máximo 3)
        if (dashClientsList) {
            dashClientsList.innerHTML = clients.length ? '' : '<p style="color:var(--text-secondary); padding: 10px;">Nenhum cliente cadastrado.</p>';
            clients.slice(-3).reverse().forEach(client => {
                const div = document.createElement('div');
                div.classList.add('client');
                div.innerHTML = `
                    <div class="client-info">
                        <img src="${client.avatar}">
                        <div>
                            <strong>${client.name}</strong>
                            <p style="color:#94a3b8;font-size:13px;">${client.project}</p>
                        </div>
                    </div>
                    <div class="status ${client.status}">${client.status === 'active' ? 'Ativo' : 'Pendente'}</div>
                `;
                dashClientsList.appendChild(div);
            });
        }

        // Lista de Tarefas (máximo 3)
        if (dashTasksList) {
            dashTasksList.innerHTML = tasks.length ? '' : '<p style="color:var(--text-secondary); padding: 10px;">Nenhuma tarefa pendente.</p>';
            tasks.slice(0, 3).forEach(task => {
                const div = document.createElement('div');
                div.classList.add('task');
                const tagName = task.tag.replace('tag-', '').toUpperCase();
                div.innerHTML = `
                    <div class="task-tag ${task.tag}">${tagName}</div>
                    <h3>${task.title}</h3>
                    <p>${task.desc}</p>
                    <div class="progress"><span style="width:20%;"></span></div>
                `;
                dashTasksList.appendChild(div);
            });
        }
    }

    function renderChart() {
        if (!ctx) return;

        chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Receita',
                    data: financeData.revenue,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59,130,246,.2)',
                    tension: .4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#fff' } }
                },
                scales: {
                    x: {
                        ticks: { color: '#94a3b8' },
                        grid: { color: 'rgba(255,255,255,.05)' }
                    },
                    y: {
                        ticks: { color: '#94a3b8' },
                        grid: { color: 'rgba(255,255,255,.05)' }
                    }
                }
            }
        });
    }

    function updateChart() {
        if (chart) {
            chart.data.datasets[0].data = financeData.revenue;
            chart.update();
        }
    }

    // Monitora mudança de tema para atualizar cores do gráfico
    const observer = new MutationObserver(() => {
        if (chart) {
            chart.options.plugins.legend.labels.color = getComputedStyle(document.documentElement).getPropertyValue('--text').trim();
            chart.update();
        }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    initFinance();
});
