import { initHabitList } from './habitList.js';
import { initHabitForm } from './habitForm.js';
import { initProfile } from './profile.js';
import { initNotifications } from './notifications.js';
import { initDragDrop } from './dragDrop.js';

function initNavigation() {
    const screenRadios = document.querySelectorAll('.screen-radio');
    const navLinks = document.querySelectorAll('.top-navigation__link, .bottom-navigation__link');

    screenRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            updateActiveNavLinks();
        });
    });

    function updateActiveNavLinks() {
        const activeScreen = document.querySelector('.screen-radio:checked');
        if (!activeScreen) return;

        navLinks.forEach(link => {
            const linkFor = link.getAttribute('for');
            if (linkFor === activeScreen.id) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    updateActiveNavLinks();
}

function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        if (e.key === '1') {
            document.getElementById('screen-dashboard').checked = true;
        } else if (e.key === '2') {
            document.getElementById('screen-form').checked = true;
            window.dispatchEvent(new CustomEvent('openHabitForm'));
        } else if (e.key === '3') {
            document.getElementById('screen-profile').checked = true;
        } else if (e.key === 'Escape') {
            document.getElementById('screen-dashboard').checked = true;
        }
    });
}

function init() {
    initNavigation();
    initHabitList();
    initHabitForm();
    initProfile();
    initKeyboardShortcuts();
    initNotifications();
    initDragDrop();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

