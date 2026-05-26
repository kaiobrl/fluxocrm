/**
 * Implementação de Drag and Drop e Persistência para o Quadro Kanban
 */

document.addEventListener('DOMContentLoaded', () => {
    // Seletores de Elementos
    const modal = document.getElementById('task-modal');
    const openModalBtn = document.getElementById('open-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const taskForm = document.getElementById('task-form');
    const columns = document.querySelectorAll('.tasks-container');

    // Estado inicial das tarefas (vazio)
    let tasksData = JSON.parse(localStorage.getItem('kanban-tasks')) || [];

    // --- FUNÇÕES DE RENDERIZAÇÃO ---

    function renderTasks() {
        // Limpa todas as colunas
        columns.forEach(col => col.innerHTML = '');

        tasksData.forEach(task => {
            const taskElement = createTaskElement(task);
            const container = document.getElementById(`${task.status}-container`);
            if (container) {
                container.appendChild(taskElement);
            }
        });

        saveToLocalStorage();
    }

    function createTaskElement(task) {
        const div = document.createElement('div');
        div.classList.add('task');
        div.setAttribute('draggable', 'true');
        div.setAttribute('data-id', task.id);

        const tagName = task.tag.replace('tag-', '').toUpperCase();

        div.innerHTML = `
            <div class="task-tag ${task.tag}">${tagName}</div>
            <h3>${task.title}</h3>
            <p>${task.desc}</p>
            <button class="delete-task" style="background:none; border:none; color:var(--red); cursor:pointer; font-size:12px; margin-top:10px;">
                <i class="fa-solid fa-trash"></i> Excluir
            </button>
        `;

        // Eventos de Drag para cada tarefa
        div.addEventListener('dragstart', () => div.classList.add('dragging'));
        div.addEventListener('dragend', () => div.classList.remove('dragging'));

        // Evento de Excluir
        div.querySelector('.delete-task').addEventListener('click', () => {
            tasksData = tasksData.filter(t => t.id !== task.id);
            renderTasks();
        });

        return div;
    }

    // --- FUNÇÕES DE PERSISTÊNCIA ---

    function saveToLocalStorage() {
        localStorage.setItem('kanban-tasks', JSON.stringify(tasksData));
    }

    function updateTaskStatus(taskId, newStatus) {
        const task = tasksData.find(t => t.id == taskId);
        if (task) {
            task.status = newStatus;
            saveToLocalStorage();
        }
    }

    // --- EVENTOS DO MODAL ---

    openModalBtn.addEventListener('click', () => modal.classList.add('active'));
    closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newTask = {
            id: Date.now(), // ID único baseado no tempo
            title: document.getElementById('task-title').value,
            desc: document.getElementById('task-desc').value,
            tag: document.getElementById('task-tag').value,
            status: 'todo'
        };

        tasksData.push(newTask);
        renderTasks();
        
        taskForm.reset();
        modal.classList.remove('active');
    });

    // --- LÓGICA DE DRAG AND DROP ---

    columns.forEach(column => {
        column.addEventListener('dragover', (e) => {
            e.preventDefault();
            const draggingTask = document.querySelector('.dragging');
            const afterElement = getDragAfterElement(column, e.clientY);
            
            if (afterElement == null) {
                column.appendChild(draggingTask);
            } else {
                column.insertBefore(draggingTask, afterElement);
            }
        });

        column.addEventListener('drop', (e) => {
            const draggingTask = document.querySelector('.dragging');
            const taskId = draggingTask.getAttribute('data-id');
            const newStatus = column.id.replace('-container', '');
            
            updateTaskStatus(taskId, newStatus);
            
            column.parentElement.style.borderColor = 'var(--border)';
            column.parentElement.style.background = 'rgba(255, 255, 255, 0.05)';
        });

        column.addEventListener('dragenter', (e) => {
            e.preventDefault();
            column.parentElement.style.borderColor = 'var(--primary)';
            column.parentElement.style.background = 'rgba(59, 130, 246, 0.1)';
        });

        column.addEventListener('dragleave', () => {
            column.parentElement.style.borderColor = 'var(--border)';
            column.parentElement.style.background = 'rgba(255, 255, 255, 0.05)';
        });
    });

    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.task:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Inicialização
    renderTasks();
});
