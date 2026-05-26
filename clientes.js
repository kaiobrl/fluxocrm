/**
 * Gerenciamento de Clientes
 */

document.addEventListener('DOMContentLoaded', () => {
    const clientsContainer = document.getElementById('clients-container');
    const clientForm = document.getElementById('client-form');
    const openModalBtn = document.getElementById('open-client-modal');
    const closeModalBtn = document.getElementById('close-client-modal');
    const modal = document.getElementById('client-modal');

    // Dados iniciais (vazio)
    let clientsData = JSON.parse(localStorage.getItem('crm-clients')) || [];

    function renderClients() {
        if (!clientsContainer) return;
        clientsContainer.innerHTML = '';

        clientsData.forEach(client => {
            const clientElement = createClientElement(client);
            clientsContainer.appendChild(clientElement);
        });

        localStorage.setItem('crm-clients', JSON.stringify(clientsData));
    }

    function createClientElement(client) {
        const div = document.createElement('div');
        div.classList.add('client');

        div.innerHTML = `
            <div class="client-info">
                <img src="${client.avatar}" alt="${client.name}">
                <div>
                    <strong>${client.name}</strong>
                    <p style="color:#94a3b8;font-size:13px;">${client.project} • ${client.email}</p>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 15px;">
                <div class="status ${client.status}">${client.status === 'active' ? 'Ativo' : 'Pendente'}</div>
                <button class="delete-client" style="background:none; border:none; color:var(--red); cursor:pointer; font-size:12px;">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        div.querySelector('.delete-client').addEventListener('click', () => {
            clientsData = clientsData.filter(c => c.id !== client.id);
            renderClients();
        });

        return div;
    }

    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => modal.classList.add('active'));
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
    }

    if (clientForm) {
        clientForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newClient = {
                id: Date.now(),
                name: document.getElementById('client-name').value,
                email: document.getElementById('client-email').value,
                project: document.getElementById('client-project').value,
                status: document.getElementById('client-status').value,
                avatar: `https://i.pravatar.cc/100?u=${Date.now()}` // Avatar aleatório baseado no tempo
            };

            clientsData.push(newClient);
            renderClients();

            clientForm.reset();
            modal.classList.remove('active');
        });
    }

    renderClients();
});
