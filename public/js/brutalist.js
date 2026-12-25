// Calay Banking — subtle UI helpers (active nav highlight & mobile menu tidy-up)
// No image or scroll animations — keeps movement smooth and minimal.
document.addEventListener('DOMContentLoaded', function () {
    // 1. Highlight current public-page nav link
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('nav a[href]').forEach(link => {
        const href = (link.getAttribute('href') || '').toLowerCase();
        if (href === currentFile && !href.startsWith('#')) {
            link.classList.add('text-blue-300');
        }
    });

    // 2. Public mobile menu: close on outside click & desktop resize
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuToggle && mobileMenu && !document.getElementById('mainContent')) {
        document.addEventListener('click', function (e) {
            if (!mobileMenu.classList.contains('hidden') &&
                !mobileMenu.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth >= 768) mobileMenu.classList.add('hidden');
        });
    }
});
