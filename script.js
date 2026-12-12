const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const mobileLayout = window.matchMedia('(max-width: 800px)');

function setMenuOpen(isOpen, returnFocus = false) {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.querySelector('.sr-only').textContent = isOpen ? 'Menüyü kapat' : 'Menüyü aç';
    navigation.classList.toggle('is-open', isOpen);

    if (returnFocus) {
        menuButton.focus();
    }
}

if (menuButton && navigation) {
    document.documentElement.classList.add('has-menu-toggle');

    menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
    });

    navigation.addEventListener('click', (event) => {
        if (mobileLayout.matches && event.target.closest('a')) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false, true);
        }
    });

    mobileLayout.addEventListener('change', () => setMenuOpen(false));
}
