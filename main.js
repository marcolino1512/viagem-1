/* ==========================================================================
   main.js — Tour Asia
   Este arquivo é carregado com o atributo "defer", ou seja, o HTML já está
   totalmente parseado quando este código roda (não precisamos esperar por
   DOMContentLoaded para pegar elementos do DOM).
   ========================================================================== */

/* --------------------------------------------------------------------------
   1) PRELOADER
   A tela de carregamento (#preloader) fica visível desde o primeiro momento
   (definida no HTML/CSS). Aqui escondemos ela assim que a página, incluindo
   imagens, terminar de carregar (evento "load" da window, diferente do
   "DOMContentLoaded" que dispara antes das imagens carregarem).
   Um tempo mínimo de exibição evita o "flash" da tela de loading em
   conexões muito rápidas, deixando a transição mais suave.
   -------------------------------------------------------------------------- */
(function preloader() {
    const preloaderEl = document.getElementById('preloader');
    if (!preloaderEl) return;

    const MIN_DISPLAY_TIME = 400; // ms
    const startTime = Date.now();

    function hidePreloader() {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(MIN_DISPLAY_TIME - elapsed, 0);

        setTimeout(() => {
            preloaderEl.classList.add('hidden');
            // Remove do fluxo de acessibilidade depois que a transição termina.
            preloaderEl.addEventListener('transitionend', () => {
                preloaderEl.setAttribute('aria-hidden', 'true');
            }, { once: true });
        }, remaining);
    }

    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader);
    }
})();

/* --------------------------------------------------------------------------
   2) MENU MOBILE (off-canvas)
   O menu lateral (.side-menu) já existe no HTML, fixo à direita, mas fica
   escondido atrás do .banner. Ao clicar no ícone de hambúrguer (.menu-bar),
   alternamos a classe "active" no .banner (que o desloca para a esquerda,
   ver CSS ".banner.active") e no próprio ícone (que troca de hambúrguer
   para "X", ver CSS ".menu-bar.active").
   -------------------------------------------------------------------------- */
(function mobileMenu() {
    const menuBar = document.getElementById('menu-bar');
    const banner = document.querySelector('.banner');
    const sideMenu = document.getElementById('side-menu');
    if (!menuBar || !banner || !sideMenu) return;

    function toggleMenu() {
        menuBar.classList.toggle('active');
        banner.classList.toggle('active');
    }

    function closeMenu() {
        menuBar.classList.remove('active');
        banner.classList.remove('active');
    }

    menuBar.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar em qualquer link dentro dele (mobile UX).
    sideMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // Fecha o menu com a tecla Esc.
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });
})();

/* --------------------------------------------------------------------------
   3) REVEAL ON SCROLL
   Elementos com a classe .reveal começam levemente transparentes e
   deslocados (ver CSS) e ganham a classe .in-view quando entram na tela,
   usando IntersectionObserver (mais performático que um listener de
   "scroll", pois não roda a cada frame).
   -------------------------------------------------------------------------- */
(function revealOnScroll() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
        // Fallback para navegadores muito antigos: mostra tudo direto.
        revealEls.forEach((el) => el.classList.add('in-view'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                obs.unobserve(entry.target); // anima uma única vez
            }
        });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
})();

/* --------------------------------------------------------------------------
   4) BOTÃO "VOLTAR AO TOPO"
   Aparece depois que o usuário rola a página para baixo e leva de volta
   ao início ao ser clicado.
   -------------------------------------------------------------------------- */
(function backToTop() {
    const button = document.getElementById('back-to-top');
    if (!button) return;

    const SHOW_AFTER_PX = 400;

    window.addEventListener('scroll', () => {
        button.classList.toggle('visible', window.scrollY > SHOW_AFTER_PX);
    }, { passive: true });

    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

/* --------------------------------------------------------------------------
   5) FORMULÁRIO DE CONTATO
   Este site é somente front-end (não há servidor/back-end configurado),
   então aqui apenas validamos os campos no navegador e simulamos o envio
   com uma mensagem de confirmação. Para funcionar de verdade, troque o
   bloco marcado abaixo por uma chamada fetch() para o seu back-end,
   serviço de e-mail (ex.: Formspree, EmailJS) ou similar.
   -------------------------------------------------------------------------- */
(function contactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            showStatus('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }
        if (!emailPattern.test(email)) {
            showStatus('Informe um e-mail válido.', 'error');
            return;
        }

        // ---- Ponto de integração com um back-end real ----
        // fetch('/api/contact', { method: 'POST', body: new FormData(form) })
        //     .then(...).catch(...);

        showStatus('Mensagem enviada! Entraremos em contato em breve.', 'success');
        form.reset();
    });

    function showStatus(text, type) {
        status.textContent = text;
        status.classList.remove('success', 'error');
        status.classList.add(type);
    }
})();

/* --------------------------------------------------------------------------
   6) ANO DO RODAPÉ
   Mantém o ano do copyright sempre atualizado automaticamente.
   -------------------------------------------------------------------------- */
(function footerYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
