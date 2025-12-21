import { store } from './store.js';
import { createIconElement } from './icons.js';
import { notifyHabitCompleted } from './notifications.js';

const categoryClasses = {
    health: 'habit-item__icon--health',
    productivity: 'habit-item__icon--productivity',
    mindfulness: 'habit-item__icon--mindfulness'
};

function createHabitElement(habit) {
    const article = document.createElement('article');
    article.className = `habit-item${habit.completedToday ? ' habit-item--completed' : ''}`;
    article.dataset.id = habit.id;

    const progressPercent = Math.round((habit.currentProgress / habit.targetProgress) * 100);
    const categoryClass = categoryClasses[habit.category] || 'habit-item__icon--health';

    const checkboxWrapper = document.createElement('div');
    checkboxWrapper.className = 'habit-item__checkbox-wrapper';
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `habit-${habit.id}`;
    checkbox.className = 'habit-item__checkbox';
    if (habit.completedToday) checkbox.checked = true;
    
    const checkboxLabel = document.createElement('label');
    checkboxLabel.htmlFor = `habit-${habit.id}`;
    checkboxLabel.className = 'habit-item__checkbox-label';
    
    checkboxWrapper.appendChild(checkbox);
    checkboxWrapper.appendChild(checkboxLabel);

    const iconWrapper = document.createElement('div');
    iconWrapper.className = `habit-item__icon ${categoryClass}`;
    
    const iconSvg = createIconElement(habit.icon, 'icon');
    if (iconSvg) {
        iconWrapper.appendChild(iconSvg);
    }

    const content = document.createElement('div');
    content.className = 'habit-item__content';
    
    const title = document.createElement('h3');
    title.className = 'habit-item__title';
    title.textContent = habit.title;
    
    const category = document.createElement('p');
    category.className = 'habit-item__category';
    category.textContent = habit.categoryName;
    
    const progress = document.createElement('div');
    progress.className = 'habit-item__progress';
    
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    
    const progressFill = document.createElement('div');
    progressFill.className = 'progress-bar__fill';
    progressFill.style.width = `${progressPercent}%`;
    
    progressBar.appendChild(progressFill);
    
    const progressText = document.createElement('span');
    progressText.className = 'habit-item__progress-text';
    progressText.textContent = `${habit.currentProgress}/${habit.targetProgress} дней`;
    
    progress.appendChild(progressBar);
    progress.appendChild(progressText);
    
    content.appendChild(title);
    content.appendChild(category);
    content.appendChild(progress);

    const editBtn = document.createElement('button');
    editBtn.className = 'habit-item__edit';
    editBtn.setAttribute('aria-label', 'Редактировать');
    editBtn.dataset.edit = habit.id;
    
    const editIcon = createIconElement('icons/edit.svg', 'icon');
    if (editIcon) {
        editBtn.appendChild(editIcon);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'habit-item__delete';
    deleteBtn.setAttribute('aria-label', 'Удалить');
    deleteBtn.dataset.delete = habit.id;
    
    const deleteSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    deleteSvg.setAttribute('width', '20');
    deleteSvg.setAttribute('height', '20');
    deleteSvg.setAttribute('viewBox', '0 0 24 24');
    deleteSvg.setAttribute('fill', 'none');
    deleteSvg.setAttribute('stroke', 'currentColor');
    deleteSvg.setAttribute('stroke-width', '2');
    
    const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path1.setAttribute('d', 'M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2');
    
    deleteSvg.appendChild(path1);
    deleteBtn.appendChild(deleteSvg);

    article.appendChild(checkboxWrapper);
    article.appendChild(iconWrapper);
    article.appendChild(content);
    article.appendChild(editBtn);
    article.appendChild(deleteBtn);

    return article;
}

function updateStats() {
    const stats = store.getStats();
    const statValues = document.querySelectorAll('.stat-card__value');
    if (statValues.length >= 3) {
        statValues[0].textContent = stats.completedToday;
        statValues[1].textContent = stats.maxStreak;
        statValues[2].textContent = stats.activeHabits;
    }
}

export function renderHabitList(filter = 'all') {
    const container = document.querySelector('.habit-list');
    if (!container) return;

    let habits = store.getHabits();

    if (filter === 'active') {
        habits = habits.filter(h => !h.completedToday);
    } else if (filter === 'completed') {
        habits = habits.filter(h => h.completedToday);
    }

    container.innerHTML = '';

    if (habits.length === 0) {
        container.innerHTML = `
            <div class="habit-list__empty">
                <p>Нет привычек для отображения</p>
            </div>
        `;
        return;
    }

    habits.forEach(habit => {
        container.appendChild(createHabitElement(habit));
    });

    updateStats();
}

export function initHabitList() {
    const container = document.querySelector('.habit-list');
    const filtersContainer = document.querySelector('.filters__group');

    if (container) {
        container.addEventListener('click', async (e) => {
            const checkbox = e.target.closest('.habit-item__checkbox');
            if (checkbox) {
                const article = checkbox.closest('.habit-item');
                if (!article) return;
                const id = parseInt(article.dataset.id);
                if (isNaN(id)) return;
                const habit = store.getHabitById(id);
                const wasCompleted = habit?.completedToday;
                
                await store.toggleHabitCompletion(id);
                
                if (!wasCompleted && habit) {
                    await notifyHabitCompleted(habit);
                }
                return;
            }

            const editBtn = e.target.closest('[data-edit]');
            if (editBtn) {
                const id = parseInt(editBtn.dataset.edit);
                if (isNaN(id)) return;
                store.setEditingHabit(id);
                document.getElementById('screen-form').checked = true;
                window.dispatchEvent(new CustomEvent('openHabitForm'));
                return;
            }

            const deleteBtn = e.target.closest('[data-delete]');
            if (deleteBtn) {
                const id = parseInt(deleteBtn.dataset.delete);
                if (isNaN(id)) return;
                const modalToggle = document.getElementById('modal-delete-toggle');
                const confirmBtn = document.querySelector('.modal__confirm');
                
                if (modalToggle && confirmBtn) {
                    confirmBtn.dataset.habitId = id;
                    modalToggle.checked = true;
                }
            }
        });
    }

    if (filtersContainer) {
        filtersContainer.addEventListener('change', (e) => {
            if (e.target.name === 'filter') {
                renderHabitList(e.target.value);
            }
        });
    }

    store.subscribe(() => {
        if (store.initialized) {
            const activeFilter = document.querySelector('input[name="filter"]:checked');
            renderHabitList(activeFilter ? activeFilter.value : 'all');
        }
    });

    const waitForInit = setInterval(() => {
        if (store.initialized) {
            renderHabitList();
            clearInterval(waitForInit);
        }
    }, 100);
    
    setTimeout(() => {
        clearInterval(waitForInit);
    }, 10000);

    const modalToggle = document.getElementById('modal-delete-toggle');
    const confirmBtn = document.querySelector('.modal__confirm');
    const cancelBtn = document.querySelector('.modal__cancel');

    if (confirmBtn) {
        confirmBtn.addEventListener('click', async () => {
            const id = parseInt(confirmBtn.dataset.habitId);
            if (!isNaN(id) && id) {
                await store.deleteHabit(id);
                if (modalToggle) modalToggle.checked = false;
            }
        });
    }

    if (cancelBtn && modalToggle) {
        cancelBtn.addEventListener('click', () => {
            modalToggle.checked = false;
        });
    }

    if (modalToggle) {
        modalToggle.addEventListener('change', (e) => {
            if (!e.target.checked) {
                if (confirmBtn) delete confirmBtn.dataset.habitId;
            }
        });
    }

    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay && modalToggle) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalToggle.checked = false;
            }
        });
    }

    renderHabitList();
}

