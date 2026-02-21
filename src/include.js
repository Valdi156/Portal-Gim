async function loadComponent(id, file) {
    try {
        const response = await fetch(file);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const html = await response.text();
        const element = document.getElementById(id);
        if (element) {
            element.innerHTML = html;

            // Re-initialize Alpine.js if it's available
            if (window.Alpine) {
                window.Alpine.discoverUninitializedComponents((el) => {
                    window.Alpine.initializeComponent(el);
                });
            }
        }
    } catch (error) {
        console.error('Error loading component:', error);
    }
}

async function init() {
    await Promise.all([
        loadComponent('navbar-placeholder', '/components/navbar.html'),
        loadComponent('footer-placeholder', '/components/footer.html')
    ]);

    // Set active link in navbar
    const path = window.location.pathname;
    let page = path.split("/").pop().split(".")[0] || 'index';
    if (page === '') page = 'index';

    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        if (link.getAttribute('data-page') === page) {
            link.classList.remove('text-gray-400');
            link.classList.add('text-white');
            const line = link.querySelector('.line');
            if (line) {
                line.classList.remove('w-0');
                line.classList.add('w-full');
            }
        }
    });

    const mobileLinks = document.querySelectorAll('.nav-link-mobile');
    mobileLinks.forEach(link => {
        if (link.getAttribute('data-page') === page) {
            link.classList.remove('text-[#E2E2E2]');
            link.classList.add('text-white', 'bg-white/5');
            const svg = link.querySelector('svg');
            if (svg) {
                svg.classList.remove('opacity-0', '-translate-x-2');
                svg.classList.add('opacity-100', 'translate-x-0');
            }
        }
    });
}

// Run init when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
