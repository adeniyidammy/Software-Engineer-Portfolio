(function () {
    'use strict';

    var root = document.documentElement;
    root.classList.add('js');

    // ---- Theme -----------------------------------------------------------
    // No stored choice means "follow the system"; the toggle stores an explicit one.
    var themeToggle = document.getElementById('themeToggle');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

    function currentTheme() {
        return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
    }

    themeToggle.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    });

    // ---- Header & mobile menu -------------------------------------------
    var header = document.querySelector('.site-header');
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');

    function setMenu(open) {
        navLinks.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    navToggle.addEventListener('click', function () {
        setMenu(!navLinks.classList.contains('open'));
    });
    navLinks.addEventListener('click', function (e) {
        if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); navToggle.focus(); }
    });

    function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---- Active section in the nav ----------------------------------------
    var linkFor = {};
    navLinks.querySelectorAll('a[href^="#"]').forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });

    if ('IntersectionObserver' in window) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                Object.keys(linkFor).forEach(function (id) { linkFor[id].classList.toggle('active', id === entry.target.id); });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        Object.keys(linkFor).forEach(function (id) {
            var section = document.getElementById(id);
            if (section) sectionObserver.observe(section);
        });

        // Reveal on scroll
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px' });
        document.querySelectorAll('.role, .project, .card, .skill-group, .cert, .mini, .mentor-split').forEach(function (el) {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });
    }

    // ---- Galleries -------------------------------------------------------
    var lightbox = document.getElementById('lightbox');
    var lbImg = lightbox.querySelector('img');
    var lbCaption = lightbox.querySelector('figcaption');
    var lbItems = [];
    var lbIndex = 0;

    function showInLightbox(i) {
        lbIndex = (i + lbItems.length) % lbItems.length;
        var item = lbItems[lbIndex];
        lbImg.src = item.dataset.src;
        lbImg.alt = item.querySelector('img').alt;
        lbCaption.textContent = item.dataset.caption;
    }

    document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
        var mainImg = gallery.querySelector('.gallery-main img');
        var caption = gallery.querySelector('.gallery-main figcaption');
        var thumbs = Array.prototype.slice.call(gallery.querySelectorAll('.gallery-thumbs button'));

        function select(button) {
            thumbs.forEach(function (t) { t.removeAttribute('aria-current'); });
            button.setAttribute('aria-current', 'true');
            mainImg.src = button.dataset.src;
            mainImg.alt = button.querySelector('img').alt;
            caption.textContent = button.dataset.caption;
        }

        thumbs.forEach(function (button) {
            button.addEventListener('click', function () { select(button); });
        });

        gallery.querySelector('.gallery-open').addEventListener('click', function () {
            lbItems = thumbs;
            showInLightbox(Math.max(0, thumbs.findIndex(function (t) { return t.hasAttribute('aria-current'); })));
            if (typeof lightbox.showModal === 'function') lightbox.showModal();
            else window.open(mainImg.src, '_blank', 'noopener');
        });
    });

    lightbox.querySelector('.lb-close').addEventListener('click', function () { lightbox.close(); });
    lightbox.querySelector('.lb-prev').addEventListener('click', function () { showInLightbox(lbIndex - 1); });
    lightbox.querySelector('.lb-next').addEventListener('click', function () { showInLightbox(lbIndex + 1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') showInLightbox(lbIndex - 1);
        if (e.key === 'ArrowRight') showInLightbox(lbIndex + 1);
    });

    // ---- Contact form ----------------------------------------------------
    // Static hosting has no backend, so the form opens the visitor's email app
    // with the message filled in.
    var form = document.getElementById('contactForm');
    var formError = document.getElementById('formError');
    var EMAIL = 'damilolaadeniyi1@gmail.com';

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var invalid = Array.prototype.filter.call(form.elements, function (el) {
            if (!el.name) return false;
            var bad = !el.checkValidity() || !el.value.trim();
            el.setAttribute('aria-invalid', String(bad));
            return bad;
        });
        if (invalid.length) {
            formError.textContent = 'Please fill in every field with a valid email address.';
            formError.hidden = false;
            invalid[0].focus();
            return;
        }
        formError.hidden = true;
        var data = new FormData(form);
        var body = data.get('message') + '\n\n— ' + data.get('name') + ' (' + data.get('email') + ')';
        window.location.href = 'mailto:' + EMAIL +
            '?subject=' + encodeURIComponent(data.get('subject')) +
            '&body=' + encodeURIComponent(body);
    });

    // ---- Footer year -----------------------------------------------------
    document.getElementById('year').textContent = new Date().getFullYear();
})();
