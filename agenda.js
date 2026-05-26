/**
 * Gerenciamento de Agenda/Eventos
 */

document.addEventListener('DOMContentLoaded', () => {
    const agendaContainer = document.getElementById('agenda-container');
    const eventForm = document.getElementById('event-form');
    const openModalBtn = document.getElementById('open-event-modal');
    const closeModalBtn = document.getElementById('close-event-modal');
    const modal = document.getElementById('event-modal');

    // Dados iniciais (vazio)
    let eventsData = JSON.parse(localStorage.getItem('crm-events')) || [];

    function renderEvents() {
        if (!agendaContainer) return;
        agendaContainer.innerHTML = '';

        eventsData.forEach(event => {
            const eventElement = createEventElement(event);
            agendaContainer.appendChild(eventElement);
        });

        localStorage.setItem('crm-events', JSON.stringify(eventsData));
    }

    function createEventElement(event) {
        const div = document.createElement('div');
        div.classList.add('client'); // Usando a mesma classe de estilo dos itens de lista

        const iconMap = {
            'blue': 'fa-video',
            'purple': 'fa-flag',
            'green': 'fa-location-dot'
        };

        div.innerHTML = `
            <div class="client-info">
                <div class="card-icon ${event.type}" style="width: 40px; height: 40px; border-radius: 10px; font-size: 16px;">
                    <i class="fa-solid ${iconMap[event.type] || 'fa-calendar'}"></i>
                </div>
                <div>
                    <strong>${event.title}</strong>
                    <p style="color:#94a3b8;font-size:13px;">${event.time}</p>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 15px;">
                <div class="status ${event.type === 'blue' ? 'active' : 'pending'}">${event.typeText}</div>
                <button class="delete-event" style="background:none; border:none; color:var(--red); cursor:pointer; font-size:12px;">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        div.querySelector('.delete-event').addEventListener('click', () => {
            eventsData = eventsData.filter(e => e.id !== event.id);
            renderEvents();
        });

        return div;
    }

    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => modal.classList.add('active'));
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
    }

    if (eventForm) {
        eventForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const typeSelect = document.getElementById('event-type');
            const newEvent = {
                id: Date.now(),
                title: document.getElementById('event-title').value,
                time: document.getElementById('event-time').value,
                type: typeSelect.value,
                typeText: typeSelect.options[typeSelect.selectedIndex].text.split(' ')[0]
            };

            eventsData.push(newEvent);
            renderEvents();

            eventForm.reset();
            modal.classList.remove('active');
        });
    }

    renderEvents();
});
