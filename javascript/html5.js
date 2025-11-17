// Script global untuk navigasi, active link, feather icons, smooth scroll, dan fallback konten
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
            // normalize paths for comparison
            const linkPath = a.getAttribute('href');
            a.classList.toggle('active', linkPath === path || (path.endsWith('index.html') && linkPath === '/index.html'));
        });
    }

    function injectFallbackContent() {
        // index.html
        if (location.pathname.endsWith('/index.html') || location.pathname === '/') {
            const home = document.querySelector('#home');
            const pilih = document.querySelector('#pilih');
            if (home && home.innerHTML.trim() === '') {
                home.innerHTML = '<h2>Selamat Datang di BlackCat Roadmap</h2><p>Ikuti jalur pembelajaran terstruktur untuk menguasai HTML, CSS, dan JavaScript.</p>';
            }
            if (pilih && pilih.innerHTML.trim() === '') {
                pilih.innerHTML = `
                <h2>Pilih Roadmap</h2>
                <ul class="card-container">
                    <li class="card-html5"><a href="/html/html5.html"><i data-feather="layers"></i><h3>HTML5</h3><p>Dasar hingga mahir pada struktur dan elemen HTML</p></a></li>
                    <li class="card-css"><a href="/html/css.html"><i data-feather="layout"></i><h3>CSS3</h3><p>Layout, responsif, animasi, dan teknik styling</p></a></li>
                    <li class="card-js"><a href="/html/javascript.html"><i data-feather="code"></i><h3>JavaScript</h3><p>Dasar hingga lanjutan pemrograman sisi klien</p></a></li>
                </ul>`;
            }
        }

        // info.html
        if (location.pathname.endsWith('/html/info.html')) {
            const info = document.querySelector('#info');
            if (info && info.innerHTML.trim() === '') {
                info.innerHTML = `<h2>Tentang BlackCat Roadmap</h2>
                <p>Panduan pembelajaran lengkap untuk menguasai pengembangan web secara terstruktur.</p>`;
            }
        }

        // basic fallback for roadmap pages with #roadmap section
        const roadmap = document.querySelector('#roadmap');
        if (roadmap && roadmap.innerHTML.trim() === '') {
            roadmap.innerHTML = '<h2>Roadmap</h2><p>Konten roadmap belum diisi. Silakan buka file HTML terkait untuk melengkapi.</p>';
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

    // init
    document.addEventListener('DOMContentLoaded', function () {
        renderNav();
        // feather script will be loaded from CDN in HTML; call replace here
        if (window.feather && typeof window.feather.replace === 'function') {
            window.feather.replace();
        }
        setActiveLink();
        injectFallbackContent();
        enableSmoothScroll();
    });
})();