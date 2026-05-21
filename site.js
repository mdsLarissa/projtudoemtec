document.addEventListener('DOMContentLoaded', () => {
    
    // 1. LÓGICA DA NAVBAR (SCROLL & LOGO)
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. CARROSSEL DE PROJETOS (CASES DE SUCESSO)
    // Mostra 2 itens por vez, com loop infinito
    const projectSlider = document.getElementById('projectSlider');
    const projectCards = projectSlider.querySelectorAll('.project-card');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    let currentIndex = 0;
    const gap = 30;

    const moveProjectSlider = () => {
        const containerWidth = projectSlider.parentElement.offsetWidth;
        // No desktop mostramos 2, no mobile 1
        const cardsPerView = window.innerWidth > 768 ? 2 : 1;
        const cardWidth = (containerWidth - (gap * (cardsPerView - 1))) / cardsPerView;
        
        const offset = currentIndex * (cardWidth + gap);
        projectSlider.style.transform = `translateX(-${offset}px)`;
    };

    nextBtn.addEventListener('click', () => {
        const cardsPerView = window.innerWidth > 768 ? 2 : 1;
        const maxIndex = projectCards.length - cardsPerView;

        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0; // Reset para o início (Loop)
        }
        moveProjectSlider();
    });

    prevBtn.addEventListener('click', () => {
        const cardsPerView = window.innerWidth > 768 ? 2 : 1;
        const maxIndex = projectCards.length - cardsPerView;

        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex; // Vai para o final
        }
        moveProjectSlider();
    });

    // 3. CARROSSEL DE CERTIFICAÇÕES
    // Mostra 3 itens por vez, com loop infinito
    const certSlider = document.getElementById('certSlider');
    const certCards = certSlider.querySelectorAll('.project-card');
    const nextCert = document.getElementById('nextBtnCert');
    const prevCert = document.getElementById('prevBtnCert');

    let currentCertIndex = 0;

    const moveCertSlider = () => {
        const containerWidth = certSlider.parentElement.offsetWidth;
        // No desktop mostramos 3, no tablet 2, no mobile 1
        let certsPerView = 3;
        if (window.innerWidth <= 768) certsPerView = 1;
        else if (window.innerWidth <= 992) certsPerView = 2;

        const cardWidth = (containerWidth - (gap * (certsPerView - 1))) / certsPerView;
        const offset = currentCertIndex * (cardWidth + gap);
        certSlider.style.transform = `translateX(-${offset}px)`;
    };

    nextCert.addEventListener('click', () => {
        let certsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 768 ? 2 : 1);
        const maxCertIndex = certCards.length - certsPerView;

        if (currentCertIndex < maxCertIndex) {
            currentCertIndex++;
        } else {
            currentCertIndex = 0; // Reset para o início (Loop)
        }
        moveCertSlider();
    });

    prevCert.addEventListener('click', () => {
        let certsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 768 ? 2 : 1);
        const maxCertIndex = certCards.length - certsPerView;

        if (currentCertIndex > 0) {
            currentCertIndex--;
        } else {
            currentCertIndex = maxCertIndex; // Vai para o final
        }
        moveCertSlider();
    });

    // 4. FORMULÁRIO DE CONTATO
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulação de envio para o seu portfólio
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset();
        });
    }

    // 5. AJUSTE DINÂMICO (RESIZE)
    // Recalcula as posições se o usuário girar o celular ou mudar o tamanho da aba
    window.addEventListener('resize', () => {
        moveProjectSlider();
        moveCertSlider();
    });

});