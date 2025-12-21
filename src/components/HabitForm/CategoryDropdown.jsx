import React, { useState, useRef, useEffect } from 'react';
import styles from './CategoryDropdown.module.css';

const categories = [
    { value: 'health', label: 'Здоровье' },
    { value: 'productivity', label: 'Развитие' },
    { value: 'mindfulness', label: 'Осознанность' }
];

function CategoryDropdown({ selectedCategory, onSelect, error }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const selectedCategoryLabel = categories.find(c => c.value === selectedCategory)?.label || 'Выберите категорию';

    return (
        <div className={styles.dropdown} ref={dropdownRef}>
            <button
                type="button"
                className={`${styles.button} ${error ? styles.buttonError : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={selectedCategory ? styles.selected : styles.placeholder}>
                    {selectedCategoryLabel}
                </span>
                <svg
                    className={styles.arrow}
                    width="12"
                    height="8"
                    viewBox="0 0 12 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                >
                    <path
                        d="M1 1L6 6L11 1"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
            {isOpen && (
                <div className={styles.list}>
                    {categories.map(category => (
                        <label
                            key={category.value}
                            className={`${styles.option} ${selectedCategory === category.value ? styles.selected : ''}`}
                        >
                            <input
                                type="radio"
                                name="habit-category"
                                value={category.value}
                                checked={selectedCategory === category.value}
                                onChange={() => {
                                    onSelect(category.value);
                                    setIsOpen(false);
                                }}
                                required
                            />
                            <span>{category.label}</span>
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CategoryDropdown;

