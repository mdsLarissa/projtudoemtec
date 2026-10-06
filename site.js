document.addEventListener('DOMContentLoaded', () => {

    const IMG = {
        dc:    'https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?q=80&w=800',
        ind:   'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?q=80&w=800',
        corp:  'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800',
        solar: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800',
        shop:  'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800',
        log:   'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800'
    };

    const stats = [
        { valor: new Date().getFullYear() - 2009, sufixo: '+', label: 'Anos de atuação' },
        { valor: 480, sufixo: '+', label: 'Projetos entregues' },
        { valor: 120, sufixo: '+', label: 'Clientes atendidos' },
        { valor: 35,  sufixo: '',  label: 'Profissionais técnicos' }
    ];

    const cases = [
        {
            id: 'data-center-alfa', titulo: 'Data Center Alfa', subtitulo: 'Infraestrutura Crítica',
            categoria: 'Data Center', cliente: 'Global Data', local: 'Barueri - SP', ano: 2024, duracao: '8 meses',
            desafio: 'Expandir a capacidade de um data center em operação sem interromper serviços críticos, com exigência de redundância N+1 e disponibilidade de 99,99%.',
            solucao: 'Planejamos a obra em fases noturnas, instalamos novos quadros de distribuição com barramentos redundantes, cabeamento estruturado categoria 6A e backbone em fibra óptica, com testes e certificação ponto a ponto.',
            resultados: [
                { valor: '99,99%', label: 'disponibilidade' },
                { valor: '+40%', label: 'capacidade de racks' },
                { valor: '0', label: 'paradas durante a obra' }
            ],
            escopo: ['Elétrica de potência', 'Cabeamento estruturado', 'Fibra óptica', 'Certificação de rede'],
            imgs: [IMG.dc, IMG.corp]
        },
        {
            id: 'parque-industrial-sul', titulo: 'Parque Industrial Sul', subtitulo: 'Energia e Automação',
            categoria: 'Industrial', cliente: 'Construmax', local: 'Sorocaba - SP', ano: 2023, duracao: '11 meses',
            desafio: 'Modernizar a distribuição elétrica de uma planta com 3 galpões, reduzindo falhas e consumo, sem parar a produção.',
            solucao: 'Substituímos painéis antigos por CCMs com medição inteligente, implantamos automação com CLPs e supervisório e reorganizamos a infraestrutura de cabos em eletrocalhas.',
            resultados: [
                { valor: '-28%', label: 'consumo de energia' },
                { valor: '-35%', label: 'paradas não programadas' },
                { valor: '3', label: 'galpões atendidos' }
            ],
            escopo: ['Elétrica industrial', 'Automação', 'Painéis e CCMs', 'Eficiência energética'],
            imgs: [IMG.ind, IMG.solar]
        },
        {
            id: 'sede-corporativa', titulo: 'Sede Corporativa', subtitulo: 'Rede e Alta Performance',
            categoria: 'Corporativo', cliente: 'Nexus Participações', local: 'São Paulo - SP', ano: 2025, duracao: '5 meses',
            desafio: 'Estruturar a rede de um novo edifício de 12 andares, com Wi-Fi corporativo de alta densidade e controle de acesso seguro.',
            solucao: 'Projeto e instalação de cabeamento Cat6A, racks por andar, Wi-Fi 6 com site survey e controle de acesso integrado ao CFTV.',
            resultados: [
                { valor: '1.800', label: 'pontos de rede certificados' },
                { valor: '12', label: 'andares atendidos' },
                { valor: '<5 ms', label: 'latência interna' }
            ],
            escopo: ['Cabeamento estruturado', 'Wi-Fi corporativo', 'Segurança digital', 'CFTV'],
            imgs: [IMG.corp, IMG.dc]
        },
        {
            id: 'usina-solar-delta', titulo: 'Usina Solar Delta', subtitulo: 'Energia Sustentável',
            categoria: 'Energia', cliente: 'Volt Energia', local: 'Itu - SP', ano: 2023, duracao: '9 meses',
            desafio: 'Integrar a geração fotovoltaica à rede da concessionária, com proteção adequada e monitoramento remoto.',
            solucao: 'Instalação de inversores, string boxes, subestação de média tensão e sistema SCADA com monitoramento em tempo real.',
            resultados: [
                { valor: '2,4 MWp', label: 'potência instalada' },
                { valor: '3.500 MWh', label: 'geração anual estimada' },
                { valor: '98%', label: 'disponibilidade do sistema' }
            ],
            escopo: ['Média tensão', 'Inversores e proteção', 'SCADA / monitoramento'],
            imgs: [IMG.solar, IMG.ind]
        },
        {
            id: 'shopping-center-leste', titulo: 'Shopping Center Leste', subtitulo: 'Manutenção Preventiva',
            categoria: 'Corporativo', cliente: 'Rede Leste Shopping', local: 'São Paulo - SP', ano: 2025, duracao: '12 meses (contrato contínuo)',
            desafio: 'Reduzir falhas elétricas e de rede em um shopping com operação diária, sem impactar lojistas e visitantes.',
            solucao: 'Plano de manutenção preventiva com termografia, inspeção de quadros, revisão de nobreaks e geradores, com atendimento em janelas fora do horário comercial.',
            resultados: [
                { valor: '-60%', label: 'chamados corretivos' },
                { valor: '24h', label: 'plantão técnico' },
                { valor: '100%', label: 'conformidade NR-10' }
            ],
            escopo: ['Termografia', 'Manutenção elétrica', 'Nobreaks e geradores', 'NR-10'],
            imgs: [IMG.shop, IMG.corp]
        },
        {
            id: 'logistica-global', titulo: 'Logística Global', subtitulo: 'Segurança Eletrônica',
            categoria: 'Segurança', cliente: 'Techlog', local: 'Guarulhos - SP', ano: 2024, duracao: '6 meses',
            desafio: 'Proteger um centro de distribuição de 40 mil m² com monitoramento integrado e rastreabilidade de acessos.',
            solucao: 'CFTV IP com análise de vídeo, controle de acesso por biometria e central de monitoramento integrada à rede em fibra.',
            resultados: [
                { valor: '240', label: 'câmeras IP' },
                { valor: '40 mil m²', label: 'área monitorada' },
                { valor: '-70%', label: 'acessos indevidos' }
            ],
            escopo: ['CFTV IP', 'Controle de acesso', 'Fibra óptica', 'Central de monitoramento'],
            imgs: [IMG.log, IMG.dc]
        }
    ];

    const certificacoes = [
        {
            id: 'iso-9001', nome: 'ISO 9001:2015', sigla: 'ISO 9001',
            logo: 'https://cdn.worldvectorlogo.com/logos/iso-9001.svg',
            emissor: 'Organismo certificador acreditado', registro: 'QMS-BR-2024-01872',
            emissao: '2024-03-15', validade: '2027-03-14',
            escopo: 'Gestão da qualidade em projetos e serviços de engenharia elétrica e infraestrutura de TI.',
            descricao: 'Garante a padronização e a excelência nos processos de gestão da qualidade da empresa.'
        },
        {
            id: 'furukawa', nome: 'Furukawa – Integrador Certificado', sigla: 'FURUKAWA',
            logo: 'https://seeklogo.com/images/F/furukawa-logo-D370A7000B-seeklogo.com.png',
            emissor: 'Furukawa', registro: 'FUR-SP-2025-0436',
            emissao: '2025-02-01', validade: '2027-01-31',
            escopo: 'Instalação e certificação de redes de cabeamento estruturado e fibra óptica.',
            descricao: 'Certifica a expertise na instalação de redes de alto desempenho e cabeamento estruturado.'
        },
        {
            id: 'crea-sp', nome: 'CREA-SP – Registro de Pessoa Jurídica', sigla: 'CREA',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_crea.png',
            emissor: 'Conselho Regional de Engenharia e Agronomia de SP', registro: 'PJ-SP-0000000',
            emissao: '2026-01-10', validade: '2027-12-31',
            escopo: 'Responsabilidade técnica em engenharia elétrica.',
            descricao: 'Registro profissional que habilita a execução e a responsabilidade técnica em engenharia elétrica.'
        },
        {
            id: 'intel-gold', nome: 'Intel Technology Provider – Gold', sigla: 'INTEL GOLD',
            logo: 'https://logodownload.org/wp-content/uploads/2014/10/intel-logo-1.png',
            emissor: 'Intel', registro: 'ITP-GLD-2025-7710',
            emissao: '2025-06-01', validade: '2027-06-30',
            escopo: 'Fornecimento de hardware e soluções de infraestrutura baseadas em plataformas Intel.',
            descricao: 'Parceria estratégica para fornecimento de hardware de ponta em soluções de infraestrutura.'
        }
    ];

    const fmtData = iso => new Date(iso + 'T00:00:00').toLocaleDateString('pt-BR');
    const vigente = c => new Date(c.validade + 'T23:59:59') >= new Date();
    const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

    const svgUri = (texto, selo) => {
        const t = esc(texto || 'Tudo em Tec');
        let svg;
        if (selo) {
            const palavras = t.split(' ');
            const maior = Math.max(...palavras.map(p => p.length));
            const tam = Math.min(56, Math.floor(190 / (maior * 0.68)));
            const alt = tam * 1.15;
            const y0 = 100 - ((palavras.length - 1) * alt) / 2 + tam * 0.35;
            const linhas = palavras.map((p, i) =>
                `<text x="100" y="${(y0 + i * alt).toFixed(1)}" font-family="Arial,sans-serif" font-size="${tam}" font-weight="800" fill="#0f172a" text-anchor="middle">${p}</text>`
            ).join('');
            svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${linhas}</svg>`;
        } else {
            svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#1e3a5f"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="310" font-family="Arial,sans-serif" font-size="40" font-weight="700" fill="#ffffff" text-anchor="middle">${t}</text></svg>`;
        }
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    };

    const navbar = document.querySelector('.navbar');

    document.addEventListener('error', e => {
        const img = e.target;
        if (!img || img.tagName !== 'IMG' || img.dataset.fb === 'done') return;

        if (img.classList.contains('logo-img')) {
            navbar.classList.add('no-logo');
            return;
        }
        if (img.closest('.cert-seal')) {
            img.dataset.fb = 'done';
            img.src = svgUri(img.dataset.sigla, true);
            return;
        }
        if (!img.dataset.fb) {
            img.dataset.fb = '1';
            img.src = `https://picsum.photos/seed/${encodeURIComponent(img.alt || 'tudoemtec')}/800/600`;
            return;
        }
        img.dataset.fb = 'done';
        img.src = svgUri(img.alt, false);
    }, true);

    const logoImg = document.querySelector('.logo-img');
    if (logoImg && logoImg.complete && logoImg.naturalWidth === 0) {
        navbar.classList.add('no-logo');
    }

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const mobileMenu = window.matchMedia('(max-width: 900px)');

    const setMenu = open => {
        navbar.classList.toggle('menu-open', open);
        menuToggle.setAttribute('aria-expanded', open);
        menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };

    menuToggle.addEventListener('click', () => {
        setMenu(!navbar.classList.contains('menu-open'));
    });

    mainNav.addEventListener('click', e => {
        if (!mobileMenu.matches) return;
        const link = e.target.closest('a');
        if (!link) return;

        const item = link.closest('.nav-item');

        if (link.parentElement === item && item.querySelector('.dropdown')) {
            e.preventDefault();
            mainNav.querySelectorAll('.nav-item.open').forEach(i => {
                if (i !== item) i.classList.remove('open');
            });
            item.classList.toggle('open');
            return;
        }

        if (link.getAttribute('href') === '#') {
            e.preventDefault();
            const pai = link.closest('.dropdown').previousElementSibling;
            const alvo = document.querySelector(pai.getAttribute('href'));
            if (alvo) alvo.scrollIntoView({ behavior: 'smooth' });
        }

        setMenu(false);
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') setMenu(false);
    });

    mobileMenu.addEventListener('change', e => {
        if (!e.matches) {
            setMenu(false);
            mainNav.querySelectorAll('.nav-item.open').forEach(i => i.classList.remove('open'));
        }
    });

    const statsGrid = document.getElementById('statsGrid');
    statsGrid.innerHTML = stats.map(s => `
        <div class="stat">
            <strong data-target="${s.valor}" data-suffix="${s.sufixo}">0${s.sufixo}</strong>
            <span>${s.label}</span>
        </div>`).join('');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animateCount = el => {
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix;
        if (reduceMotion) { el.textContent = target + suffix; return; }
        const duration = 1600;
        const start = performance.now();
        const tick = now => {
            const p = Math.min((now - start) / duration, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    const statsObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });
    statsGrid.querySelectorAll('strong').forEach(el => statsObserver.observe(el));

    const modal = document.getElementById('modal');
    const modalPanel = document.getElementById('modalPanel');
    const modalContent = document.getElementById('modalContent');
    let lastFocus = null;

    const openModal = html => {
        lastFocus = document.activeElement;
        modalContent.innerHTML = html;
        modalPanel.scrollTop = 0;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        modalPanel.focus();
    };

    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    };

    modal.addEventListener('click', e => {
        if (e.target.closest('[data-close]')) closeModal();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    const createCarousel = (slider, prevBtn, nextBtn) => {
        let index = 0;

        const metrics = () => {
            const cards = slider.children;
            if (!cards.length) return { step: 0, max: 0 };
            const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
            const cardW = cards[0].getBoundingClientRect().width;
            const perView = Math.max(1, Math.round((slider.parentElement.clientWidth + gap) / (cardW + gap)));
            return { step: cardW + gap, max: Math.max(0, cards.length - perView) };
        };

        const update = () => {
            const { step, max } = metrics();
            index = Math.min(index, max);
            slider.style.transform = `translateX(-${index * step}px)`;
            const visibility = max === 0 ? 'hidden' : 'visible';
            prevBtn.style.visibility = visibility;
            nextBtn.style.visibility = visibility;
        };

        nextBtn.addEventListener('click', () => {
            const { max } = metrics();
            index = index < max ? index + 1 : 0;
            update();
        });
        prevBtn.addEventListener('click', () => {
            const { max } = metrics();
            index = index > 0 ? index - 1 : max;
            update();
        });
        window.addEventListener('resize', update);

        let startX = 0;
        const area = slider.parentElement;
        area.addEventListener('touchstart', e => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        area.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - startX;
            if (Math.abs(dx) > 50) (dx < 0 ? nextBtn : prevBtn).click();
        }, { passive: true });

        return { reset() { index = 0; update(); } };
    };

    const bindCards = (slider, attr, handler) => {
        const activate = e => {
            const card = e.target.closest(`[${attr}]`);
            if (card) handler(card.getAttribute(attr));
        };
        slider.addEventListener('click', activate);
        slider.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate(e);
            }
        });
    };

    const projectSlider = document.getElementById('projectSlider');

    const fotosAleatorias = (seed, qtd) =>
        Array.from({ length: qtd }, (_, i) => `https://picsum.photos/seed/${seed}-${i + 1}/800/600`);

    const caseCard = c => `
        <article class="project-card case-card" data-case="${c.id}" tabindex="0" role="button" aria-label="Ver case ${c.titulo}">
            <img src="${c.imgs[0]}" alt="${c.titulo}" loading="lazy">
            <span class="card-tag">${c.categoria}</span>
            <div class="project-overlay">
                <h3>${c.titulo}</h3>
                <p>${c.subtitulo}</p>
                <span class="card-more">Ver case completo →</span>
            </div>
        </article>`;

    const caseModal = c => {
        const galeria = [...c.imgs.slice(1), ...fotosAleatorias(c.id, 3)];
        return `
        <img class="modal-hero" src="${c.imgs[0]}" alt="${c.titulo}">
        <div class="modal-body">
            <span class="card-tag static">${c.categoria}</span>
            <h3>${c.titulo}</h3>
            <ul class="meta-list">
                <li><strong>Cliente</strong>${c.cliente}</li>
                <li><strong>Local</strong>${c.local}</li>
                <li><strong>Ano</strong>${c.ano}</li>
                <li><strong>Duração</strong>${c.duracao}</li>
            </ul>
            <div class="results-grid">
                ${c.resultados.map(r => `<div class="result"><strong>${r.valor}</strong><span>${r.label}</span></div>`).join('')}
            </div>
            <h4>Desafio</h4>
            <p>${c.desafio}</p>
            <h4>Solução</h4>
            <p>${c.solucao}</p>
            <h4>Escopo</h4>
            <div class="tag-list">${c.escopo.map(t => `<span>${t}</span>`).join('')}</div>
            <h4>Galeria</h4>
            <div class="gallery">
                ${galeria.map((src, i) => `<img src="${src}" alt="${c.titulo} - foto ${i + 1}" loading="lazy">`).join('')}
            </div>
        </div>`;
    };

    projectSlider.innerHTML = cases.map(caseCard).join('');
    createCarousel(projectSlider, document.getElementById('prevBtn'), document.getElementById('nextBtn')).reset();

    bindCards(projectSlider, 'data-case', id => {
        openModal(caseModal(cases.find(c => c.id === id)));
    });

    const certSlider = document.getElementById('certSlider');

    const certCard = c => {
        const ok = vigente(c);
        return `
        <article class="cert-card" data-cert="${c.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${c.nome}">
            <div class="cert-seal">
                <img src="${c.logo || svgUri(c.sigla, true)}" alt="${c.nome}" data-sigla="${c.sigla}">
            </div>
            <h3>${c.nome}</h3>
            <p class="cert-issuer">${c.emissor}</p>
            <dl class="cert-meta">
                <div><dt>Registro</dt><dd>${c.registro}</dd></div>
                <div><dt>Validade</dt><dd>${fmtData(c.validade)}</dd></div>
            </dl>
            <span class="status-pill${ok ? '' : ' expired'}">${ok ? '● Vigente' : '● Vencido'}</span>
            <span class="card-more">Ver certificado →</span>
        </article>`;
    };

    const certModal = c => `
        <div class="modal-body">
            <h3>${c.nome}</h3>
            <div class="cert-preview">
                <span class="cert-watermark">DEMONSTRAÇÃO</span>
                <p class="cert-small">CERTIFICADO</p>
                <p>Certificamos que</p>
                <h4>Tudo em Tec – Engenharia e Tecnologia</h4>
                <p>atende aos requisitos de <strong>${c.nome}</strong>.</p>
                <div class="cert-foot">
                    <span>Nº ${c.registro}</span>
                    <span>Emissão ${fmtData(c.emissao)}</span>
                    <span>Validade ${fmtData(c.validade)}</span>
                </div>
            </div>
            <p>${c.descricao}</p>
            <h4>Detalhes</h4>
            <ul class="meta-list">
                <li><strong>Emissor</strong>${c.emissor}</li>
                <li><strong>Registro</strong>${c.registro}</li>
                <li><strong>Emissão</strong>${fmtData(c.emissao)}</li>
                <li><strong>Validade</strong>${fmtData(c.validade)}</li>
            </ul>
            <h4>Escopo</h4>
            <p>${c.escopo}</p>
        </div>`;

    certSlider.innerHTML = certificacoes.map(certCard).join('');
    createCarousel(certSlider, document.getElementById('prevBtnCert'), document.getElementById('nextBtnCert')).reset();

    bindCards(certSlider, 'data-cert', id => {
        openModal(certModal(certificacoes.find(c => c.id === id)));
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset();
        });
    }
});