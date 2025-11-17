// Fungsi khusus untuk halaman info.html:
// - render navigasi (hanya di page ini)
// - set active link
// - inisialisasi feather icons
// - isi fallback konten #info bila kosong
// - smooth scroll untuk anchor internal
(function () {
    const navItems = [
        { href: '/index.html', label: 'Beranda', icon: 'home' },
        { href: '/html/info.html', label: 'Info', icon: 'info' },
        { href: '/html/autors.html', label: 'Penulis', icon: 'user' }
    ];

    function renderNav() {
        const ul = document.querySelector('nav ul');
        if (!ul) return;
        ul.innerHTML = navItems.map(item =>
            `<li><a href="${item.href}"><i data-feather="${item.icon}"></i>${item.label}</a></li>`
        ).join('');
    }

    function setActiveLink() {
        const path = location.pathname.replace(/\/$/, '/index.html');
        document.querySelectorAll('nav a').forEach(a => {
            const linkPath = a.getAttribute('href');
            a.classList.toggle('active', linkPath === path || (path.endsWith('/index.html') && linkPath === '/index.html'));
        });
    }

    function injectInfoContent() {
        const info = document.querySelector('#info');
        if (!info) return;
        if (info.innerHTML.trim() === '') {
            info.innerHTML = `
                <h2>Tentang BlackCat Roadmap</h2>
                <p>Panduan pembelajaran lengkap untuk menguasai pengembangan web secara terstruktur.</p>

                <h3>Visi</h3>
                <p>Membantu developer belajar secara terstruktur dari dasar hingga mahir.</p>

                <h3>Jalur Pembelajaran</h3>
                <ul class="card-container">
                    <li class="card-html5">
                        <a href="/html/html5.html">
                            <i data-feather="layers"></i>
                            <h3>HTML5</h3>
                            <p>Roadmap lengkap HTML5</p>
                        </a>
                    </li>
                    <li class="card-css">
                        <a href="/html/css.html">
                            <i data-feather="layout"></i>
                            <h3>CSS3</h3>
                            <p>Roadmap lengkap CSS</p>
                        </a>
                    </li>
                    <li class="card-js">
                        <a href="/html/javascript.html">
                            <i data-feather="code"></i>
                            <h3>JavaScript</h3>
                            <p>Roadmap lengkap JavaScript</p>
                        </a>
                    </li>
                </ul>
            `;
        }
    }

    function enableSmoothScroll() {
        document.addEventListener('click', function (e) {
            const a = e.target.closest('a[href^="#"]');
            if (!a) return;
            const id = a.getAttribute('href').slice(1);
            const el = document.getElementById(id);
            if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.pushState(null, '', `#${id}`);
            }
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        renderNav();
        if (window.feather && typeof window.feather.replace === 'function') {
            window.feather.replace();
        }
        setActiveLink();
        injectInfoContent();
        enableSmoothScroll();
    });
})();