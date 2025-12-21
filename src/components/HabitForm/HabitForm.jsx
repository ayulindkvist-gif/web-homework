import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import IconSelector from './IconSelector';
import CategoryDropdown from './CategoryDropdown';
import styles from './HabitForm.module.css';

const categoryNames = {
    health: 'Здоровье',
    productivity: 'Развитие',
    mindfulness: 'Осознанность'
};

function HabitForm({ setActiveScreen }) {
    const { addHabit, updateHabit, editingHabitId, getHabitById, setEditingHabitId } = useStore();
    const editingHabit = editingHabitId ? getHabitById(editingHabitId) : null;

    const [formData, setFormData] = useState({
        title: '',
        icon: '/icons/dumbbell.svg',
        category: 'health',
        frequency: 'daily',
        reminder: false,
        note: ''
    });

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    useEffect(() => {
        if (editingHabit) {
            setFormData({
                title: editingHabit.title,
                icon: editingHabit.icon,
                category: editingHabit.category,
                frequency: editingHabit.frequency,
                reminder: editingHabit.reminder || false,
                note: editingHabit.note || ''
            });
        } else {
            setFormData({
                title: '',
                icon: '/icons/dumbbell.svg',
                category: 'health',
                frequency: 'daily',
                reminder: false,
                note: ''
            });
        }
    }, [editingHabit, editingHabitId]);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (touched[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) {
            newErrors.title = 'Это поле обязательно для заполнения';
        }
        if (!formData.category) {
            newErrors.category = 'Выберите категорию';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setTouched({ title: true, category: true });

        if (!validate()) {
            return;
        }

        const habitData = {
            ...formData,
            categoryName: categoryNames[formData.category]
        };

        if (editingHabit) {
            updateHabit(editingHabit.id, habitData);
        } else {
            addHabit(habitData);
        }

        setEditingHabitId(null);
        setActiveScreen('dashboard');
    };

    const handleCancel = () => {
        setEditingHabitId(null);
        setActiveScreen('dashboard');
    };

    return (
        <section className={styles.screen}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>
                        {editingHabit ? 'Редактировать привычку' : 'Добавить задачу'}
                    </h1>
                    <p className={styles.subtitle}>
                        {editingHabit ? 'Измените параметры привычки' : 'Создайте новую полезную привычку'}
                    </p>
                </div>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="habit-name" className={styles.label}>
                        Название привычки *
                    </label>
                    <input
                        type="text"
                        id="habit-name"
                        className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
                        required
                        placeholder="Например: Читать 30 минут в день"
                        value={formData.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        onBlur={() => handleBlur('title')}
                    />
                    {errors.title && <span className={styles.error}>{errors.title}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Иконка</label>
                    <IconSelector
                        selectedIcon={formData.icon}
                        onSelect={(icon) => handleChange('icon', icon)}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Категория *</label>
                    <CategoryDropdown
                        selectedCategory={formData.category}
                        onSelect={(category) => handleChange('category', category)}
                        error={errors.category}
                    />
                    {errors.category && <span className={styles.error}>{errors.category}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Частота *</label>
                    <div className={styles.radioGroup}>
                        <label className={styles.radioOption}>
                            <input
                                type="radio"
                                name="frequency"
                                value="daily"
                                checked={formData.frequency === 'daily'}
                                onChange={(e) => handleChange('frequency', e.target.value)}
                                required
                            />
                            <span className={styles.radioLabel}>Ежедневно</span>
                        </label>
                        <label className={styles.radioOption}>
                            <input
                                type="radio"
                                name="frequency"
                                value="weekly"
                                checked={formData.frequency === 'weekly'}
                                onChange={(e) => handleChange('frequency', e.target.value)}
                                required
                            />
                            <span className={styles.radioLabel}>Раз в неделю</span>
                        </label>
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.checkboxOption}>
                        <input
                            type="checkbox"
                            checked={formData.reminder}
                            onChange={(e) => handleChange('reminder', e.target.checked)}
                        />
                        <span className={styles.checkboxLabel}>Включить напоминания</span>
                    </label>
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="habit-note" className={styles.label}>Заметка</label>
                    <textarea
                        id="habit-note"
                        className={styles.textarea}
                        rows="4"
                        placeholder="Дополнительная информация о привычке..."
                        value={formData.note}
                        onChange={(e) => handleChange('note', e.target.value)}
                    />
                </div>

                <div className={styles.formActions}>
                    <button type="submit" className={styles.btnPrimary}>Сохранить</button>
                    <button type="button" className={styles.btnSecondary} onClick={handleCancel}>
                        Отменить
                    </button>
                </div>
            </form>
        </section>
    );
}

export default HabitForm;

