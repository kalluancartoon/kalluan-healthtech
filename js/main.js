/* Vanilla JS ultraleve (< 2 KB) — Green Software Foundation */
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const yearSpan = document.getElementById('current-year');

    // Inicialização do Dark Mode
    if (
        localStorage.theme === 'dark' ||
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = root.classList.toggle('dark');
            localStorage.theme = isDark ? 'dark' : 'light';
        });
    }

    // Menu Mobile Responsivo
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Atualização dinâmica do ano no rodapé
    if (yearSpan) {
        yearSpan.textContent = String(new Date().getFullYear());
    }
});