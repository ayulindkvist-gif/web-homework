import { store } from './store.js';

const categoryNames = {
    health: 'Здоровье',
    productivity: 'Развитие',
    mindfulness: 'Осознанность'
};

function getFormData(form) {
    const formData = new FormData(form);
    const iconInput = form.querySelector('input[name="habit-icon"]:checked');
    const categoryInput = form.querySelector('input[name="habit-category"]:checked');
    const reminderInput = form.querySelector('input[name="reminder"]');
    const noteInput = form.querySelector('#habit-note');

    const nameInput = form.querySelector('#habit-name');

    return {
        title: formData.get('habit-name') || (nameInput ? nameInput.value : ''),
        icon: iconInput ? iconInput.value : 'icons/dumbbell.svg',
        category: categoryInput ? categoryInput.value : 'health',
        categoryName: categoryInput ? categoryNames[categoryInput.value] : 'Здоровье',
        frequency: formData.get('frequency') || 'daily',
        reminder: reminderInput ? reminderInput.checked : false,
        note: noteInput ? noteInput.value : ''
    };
}

function populateForm(habit) {
    const form = document.querySelector('.habit-form');
    if (!form || !habit) return;

    const nameInput = form.querySelector('#habit-name');
    if (nameInput) nameInput.value = habit.title;

    const iconInput = form.querySelector(`input[name="habit-icon"][value="${habit.icon}"]`);
    if (iconInput) iconInput.checked = true;

    const categoryInput = form.querySelector(`input[name="habit-category"][value="${habit.category}"]`);
    if (categoryInput) {
        categoryInput.checked = true;
        updateDropdownDisplay(habit.category);
    }

    const frequencyInput = form.querySelector(`input[name="frequency"][value="${habit.frequency}"]`);
    if (frequencyInput) frequencyInput.checked = true;

    const reminderInput = form.querySelector('input[name="reminder"]');
    if (reminderInput) reminderInput.checked = habit.reminder;

    const noteInput = form.querySelector('#habit-note');
    if (noteInput) noteInput.value = habit.note || '';

    updateFormHeader(true);
}

function resetForm() {
    const form = document.querySelector('.habit-form');
    if (!form) return;

    form.reset();
    form.classList.remove('submitted');
    
    const inputs = form.querySelectorAll('.form-input, .form-select');
    inputs.forEach(input => {
        input.classList.remove('touched');
    });

    const dropdownToggle = form.querySelector('#dropdown-toggle');
    if (dropdownToggle) dropdownToggle.checked = false;

    const selectedText = form.querySelector('.custom-dropdown__selected-text');
    if (selectedText) {
        selectedText.textContent = '';
        selectedText.style.display = 'none';
    }

    const placeholder = form.querySelector('.custom-dropdown__selected--placeholder');
    if (placeholder) placeholder.style.display = '';

    store.clearEditingHabit();
    updateFormHeader(false);
}

function updateFormHeader(isEditing) {
    const header = document.querySelector('#form .dashboard-header');
    if (!header) return;

    const title = header.querySelector('.header__title');
    const subtitle = header.querySelector('.header__subtitle');

    if (title) title.textContent = isEditing ? 'Редактировать привычку' : 'Добавить задачу';
    if (subtitle) subtitle.textContent = isEditing ? 'Измените параметры привычки' : 'Создайте новую полезную привычку';
}

function updateDropdownDisplay(category) {
    const form = document.querySelector('.habit-form');
    if (!form) return;
    
    const dropdown = form.querySelector('.custom-dropdown');
    if (!dropdown) return;
    
    const placeholder = dropdown.querySelector('.custom-dropdown__selected--placeholder');
    const selectedText = dropdown.querySelector('.custom-dropdown__selected-text');

    if (!placeholder || !selectedText) return;

    if (category && categoryNames[category]) {
        placeholder.style.display = 'none';
        selectedText.textContent = categoryNames[category];
        selectedText.style.display = 'inline';
    } else {
        placeholder.style.display = '';
        selectedText.style.display = 'none';
        selectedText.textContent = '';
    }
}

export function initHabitForm() {
    const form = document.querySelector('.habit-form');
    if (!form) return;

    const nameInput = form.querySelector('#habit-name');
    if (nameInput) {
        nameInput.addEventListener('blur', () => {
            nameInput.classList.add('touched');
        });
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        form.classList.add('submitted');

        const categoryInput = form.querySelector('input[name="habit-category"]:checked');

        if (!nameInput.value.trim()) {
            nameInput.classList.add('touched');
            nameInput.focus();
            return;
        }

        if (!categoryInput) {
            const dropdownToggle = form.querySelector('#dropdown-toggle');
            if (dropdownToggle) dropdownToggle.checked = true;
            return;
        }

        const habitData = getFormData(form);
        const editingHabit = store.getEditingHabit();

        if (editingHabit) {
            await store.updateHabit(editingHabit.id, habitData);
        } else {
            await store.addHabit(habitData);
        }

        resetForm();
        document.getElementById('screen-dashboard').checked = true;
    });

    const cancelBtn = form.querySelector('.btn--secondary');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            resetForm();
        });
    }

    const categoryOptions = form.querySelectorAll('.custom-dropdown__option input[type="radio"]');
    categoryOptions.forEach(option => {
        option.addEventListener('change', (e) => {
            updateDropdownDisplay(e.target.value);
            const dropdownToggle = form.querySelector('#dropdown-toggle');
            if (dropdownToggle) dropdownToggle.checked = false;
        });
    });

    window.addEventListener('openHabitForm', () => {
        const editingHabit = store.getEditingHabit();
        if (editingHabit) {
            populateForm(editingHabit);
        } else {
            resetForm();
        }
    });

    const addButtons = document.querySelectorAll('label[for="screen-form"]');
    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!btn.closest('.habit-item')) {
                store.clearEditingHabit();
                setTimeout(() => {
                    resetForm();
                }, 0);
            }
        });
    });
}

