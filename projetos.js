/**
 * Gerenciamento de Projetos
 */

document.addEventListener('DOMContentLoaded', () => {
    const projectsContainer = document.getElementById('projects-container');
    const projectForm = document.getElementById('project-form');
    const openModalBtn = document.getElementById('open-project-modal');
    const closeModalBtn = document.getElementById('close-project-modal');
    const modal = document.getElementById('project-modal');

    // Dados iniciais (vazio)
    let projectsData = JSON.parse(localStorage.getItem('crm-projects')) || [];

    function renderProjects() {
        if (!projectsContainer) return;
        projectsContainer.innerHTML = '';

        projectsData.forEach(proj => {
            const projElement = createProjectElement(proj);
            projectsContainer.appendChild(projElement);
        });

        localStorage.setItem('crm-projects', JSON.stringify(projectsData));
    }

    function createProjectElement(proj) {
        const div = document.createElement('div');
        div.classList.add('task'); // Usando a mesma classe de estilo dos cards

        const tagName = proj.tag.replace('tag-', '').toUpperCase();

        div.innerHTML = `
            <div class="task-tag ${proj.tag}">${tagName}</div>
            <h3>${proj.title}</h3>
            <p>${proj.desc}</p>
            <div class="progress" style="margin-bottom: 15px;">
                <span style="width:${proj.progress}%;"></span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 12px; color: var(--text-secondary);">${proj.progress}% concluído</span>
                <button class="delete-project" style="background:none; border:none; color:var(--red); cursor:pointer; font-size:12px;">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        div.querySelector('.delete-project').addEventListener('click', () => {
            projectsData = projectsData.filter(p => p.id !== proj.id);
            renderProjects();
        });

        return div;
    }

    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => modal.classList.add('active'));
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
    }

    if (projectForm) {
        projectForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newProj = {
                id: Date.now(),
                title: document.getElementById('proj-title').value,
                desc: document.getElementById('proj-desc').value,
                progress: parseInt(document.getElementById('proj-progress').value),
                tag: document.getElementById('proj-tag').value
            };

            projectsData.push(newProj);
            renderProjects();

            projectForm.reset();
            modal.classList.remove('active');
        });
    }

    renderProjects();
});
