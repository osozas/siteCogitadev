// ===== PALAVRAS ROTACIONANDO =====
const palavras = [
    'advogados',
    'restaurantes',
    'clínicas',
    'consultores',
    'e-commerces',
    'startups',
    'empresas',
    'criadores'
];

let palavraAtual = 0;

function rotacionarPalavra() {
    const rotatingWord = document.getElementById('rotatingWord');

    if (rotatingWord) {
        rotatingWord.style.opacity = '0';
        rotatingWord.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            rotatingWord.textContent = palavras[palavraAtual];
            palavraAtual = (palavraAtual + 1) % palavras.length;

            rotatingWord.style.opacity = '1';
            rotatingWord.style.transform = 'translateY(0)';
        }, 300);
    }
}

rotacionarPalavra();
setInterval(rotacionarPalavra, 3000);

// ===== MENU =====
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu-floating');
    navMenu.classList.toggle('active');
}

document.querySelectorAll('.nav-menu-floating a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu-floating').classList.remove('active');
    });
});

document.addEventListener('click', (event) => {
    const header = document.querySelector('header');
    const navMenu = document.querySelector('.nav-menu-floating');

    if (header && !header.contains(event.target)) {
        navMenu.classList.remove('active');
    }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== ANIMAÇÕES AO SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.servico-card-pequeno, .beneficio-item, .portfolio-item').forEach(el => {
    observer.observe(el);
});

// ===== PORTFOLIO MODAL =====
const projetos = {
    1: {
        video: 'assets/videos/yellowportfolio.mp4',
        empresa: 'Yellow Papelaria',
        servico: 'E-Commerce',
        linguagem: 'HTML, CSS, JavaScript, Python, Django, PostgreSQL',
        descricao: 'Papelaria completa criada do zero em html e python, com todas as integrações e APIS necessarias, como estoque, envio e pagamento',
        link: 'https://yellowpapelaria.com'
    },
    2: {
        video: 'assets/videos/crossmapportfolio.mp4',
        empresa: 'Loja Online Premium',
        servico: 'E-commerce',
        linguagem: 'WordPress + WooCommerce',
        descricao: 'E-commerce completo com sistema de pagamento integrado, gestão de estoque automática e painel administrativo intuitivo.',
        link: 'https://crossmap.com.br'
    },
    3: {
        video: 'assets/videos/lgcolorsportfolio.mp4',
        empresa: 'Consultoria Empresarial',
        servico: 'Site Institucional',
        linguagem: 'React + Node.js',
        descricao: 'Site institucional responsivo com área de blog dinâmica, formulários de contato inteligentes e integração com redes sociais.',
        link: 'https://https://www.grupolgcolors.com'
    },
    4: {
        video: 'assets/videos/fitlanding.mp4',
        empresa: 'Agência de Marketing',
        servico: 'Landing Page',
        linguagem: 'HTML, CSS, JavaScript',
        descricao: 'Landing page para campanha de marketing com animações interativas e call-to-action estratégico.',
        link: 'https://exemplo.com'
    },
    5: {
        video: 'assets/videos/codemaster.mp4',
        empresa: 'Startup Inovadora',
        servico: 'E-commerce',
        linguagem: 'Next.js + Stripe',
        descricao: 'Plataforma de vendas com integração de pagamento segura e dashboard administrativo completo.',
        link: 'https://exemplo.com'
    },
    6: {
        video: 'assets/videos/aslaporfolio.mp4',
        empresa: 'Empresa de Serviços',
        servico: 'Site Institucional',
        linguagem: 'WordPress',
        descricao: 'Site profissional com portfólio interativo, depoimentos de clientes e sistema de agendamento automático.',
        link: 'https://exemplo.com'
    }
};

// Abrir Modal ao clicar no card do portfolio
document.querySelectorAll('.portfolio-item').forEach((item, index) => {
    item.addEventListener('click', function() {
        abrirModalPortfolio(index + 1);
    });
});

function abrirModalPortfolio(id) {
    const projeto = projetos[id];
    const modal = document.getElementById('portfolioModal');

    if (!modal) {
        console.error('Modal portfolioModal não encontrado');
        return;
    }

    // Atualizar vídeo
    const videoSource = modal.querySelector('source');
    videoSource.src = projeto.video;
    const videoElement = modal.querySelector('video');
    videoElement.load();

    // Atualizar informações
    document.getElementById('modalEmpresa').textContent = projeto.empresa;
    document.getElementById('modalServico').textContent = projeto.servico;
    document.getElementById('modalLinguagem').textContent = projeto.linguagem;
    document.getElementById('modalDescricao').textContent = projeto.descricao;
    document.getElementById('modalLink').href = projeto.link;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}


function fecharModalPortfolio() {
    const modal = document.getElementById('portfolioModal');
    if (!modal) return;

    const video = modal.querySelector('video');
    if (video) video.pause();

    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fechar modal ao clicar no overlay
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('portfolioModal');

    if (modal) {
        const overlay = modal.querySelector('.modal-overlay');
        const closeBtn = modal.querySelector('.close');

        if (overlay) {
            overlay.addEventListener('click', fecharModalPortfolio);
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', fecharModalPortfolio);
        }
    }

    // Fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            fecharModalPortfolio();
        }
    });
});

// ===== FORMULÁRIO =====
function enviarFormulario(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;
    const mensagem = document.getElementById('mensagem').value;

    console.log({
        nome,
        email,
        telefone,
        mensagem
    });

    alert('Formulário enviado com sucesso! Entraremos em contato em breve.');
    document.querySelector('.contato-form').reset();
}

// ===== DADOS DOS SERVIÇOS =====
const servicosData = {
    1: {
        titulo: 'Criação de Landing Page',
        resumo: 'Landing pages otimizadas para conversão, com design moderno e responsivo.',
        wordpress: {
            descricao: 'Landing pages em WordPress com temas profissionais, otimizados para SEO e conversão. Incluindo formulários, integração com email marketing e análise de dados.',
            skills: ['WordPress', 'Elementor', 'WPForms', 'SEO']
        },
        codigo: {
            descricao: 'Landing pages customizadas em HTML, CSS e JavaScript puros. Totalmente responsivas, rápidas e otimizadas para conversão com animações modernas.',
            skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsivo']
        },
        video: 'assets/videos/aslaporfolio.mp4'
    },
    2: {
        titulo: 'Site Institucional',
        resumo: 'Sites profissionais que representam sua marca com elegância.',
        wordpress: {
            descricao: 'Sites institucionais em WordPress com design profissional, blog integrado, galeria de projetos e formulários de contato avançados.',
            skills: ['WordPress', 'Divi', 'Blog', 'Segurança']
        },
        codigo: {
            descricao: 'Sites institucionais em HTML, CSS e JavaScript puros com performance excepcional, animações suaves e experiência de usuário premium.',
            skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsivo']
        },
        video: 'assets/videos/lgcolorsportfolio.mp4'
    },
    3: {
        titulo: 'E-commerce',
        resumo: 'Lojas virtuais completas com sistema de pagamento seguro.',
        wordpress: {
            descricao: 'E-commerce em WooCommerce com integração de pagamento, gestão de estoque automática, cupons e relatórios de vendas em tempo real.',
            skills: ['WooCommerce', 'Stripe', 'PayPal', 'Relatórios']
        },
        codigo: {
            descricao: 'E-commerce customizado em Node.js + React com sistema de pagamento seguro, carrinho avançado e painel administrativo completo.',
            skills: ['HTML5', 'Python', 'Django', 'PostgreSQL']
        },
        video: 'assets/videos/ecommerce.mp4'
    },
    4: {
        titulo: 'Manutenção de Sites',
        resumo: 'Suporte contínuo, atualizações de segurança e otimizações.',
        wordpress: {
            descricao: 'Oferecemos pacotes de manutenção mensal com atualizações de segurança, backups automáticos, otimização de performance e suporte técnico 24/7.',
            skills: ['Backup', 'Segurança', 'Performance', 'Suporte 24/7']
        },
        codigo: {
            descricao: 'Manutenção completa de sites customizados com monitoramento, atualizações e otimizações contínuas.',
            skills: ['Monitoramento', 'Atualizações', 'Otimização', 'Suporte']
        },
        video: 'assets/videos/manutencao.mp4'
    },
    5: {
        titulo: 'Agente de Chatbot',
        resumo: 'Chatbots inteligentes com IA para atendimento 24/7.',
        wordpress: {
            descricao: 'Chatbots integrados em WordPress que respondem perguntas automáticamente, qualificam leads e melhoram a experiência do cliente.',
            skills: ['IA/ML', 'NLP', 'Integração', 'Automação']
        },
        codigo: {
            descricao: 'Chatbots customizados com IA avançada, integração com APIs e análise de conversas em tempo real.',
            skills: ['Python', 'TensorFlow', 'API', 'Analytics']
        },
        video: 'assets/videos/chatbot.mp4'
    },
    6: {
        titulo: 'Criação e Configuração de CRM',
        resumo: 'Sistemas de gestão de relacionamento com clientes personalizados.',
        wordpress: {
            descricao: 'Implementamos CRM\'s como HubSpot ou Pipedrive integrados com seu site WordPress para melhor gestão de clientes.',
            skills: ['HubSpot', 'Pipedrive', 'Integração', 'Automação']
        },
        codigo: {
            descricao: 'CRM customizado em Node.js ou Python com banco de dados robusto e painel administrativo completo.',
            skills: ['Node.js', 'PostgreSQL', 'Dashboard', 'API']
        },
        video: 'assets/videos/crm.mp4'
    }
};

// ===== SERVIÇOS MODAL =====
// Abrir Modal ao clicar no card
document.querySelectorAll('.servico-card-pequeno').forEach(card => {
    card.addEventListener('click', function() {
        const servicoId = this.getAttribute('data-servico');
        abrirServicoModal(servicoId);
    });
});

function abrirServicoModal(servicoId) {
    const servico = servicosData[servicoId];
    const modal = document.getElementById('servicoModal');

    if (!modal) {
        console.error('Modal servicoModal não encontrado');
        return;
    }

    document.getElementById('modalTitulo').textContent = servico.titulo;
    document.getElementById('modalResumo').textContent = servico.resumo;
    document.getElementById('modalVideoElement').src = servico.video;

    // Reset para WordPress
    document.querySelectorAll('.modal-tipo .tipo-btn').forEach(btn => {
        btn.classList.remove('ativo');
    });
    document.querySelector('.modal-tipo .tipo-btn[data-tipo="wordpress"]').classList.add('ativo');

    atualizarConteudoModal(servicoId, 'wordpress');

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function fecharServicoModal() {
    const modal = document.getElementById('servicoModal');
    if (!modal) return;

    const video = document.getElementById('modalVideoElement');
    if (video) video.pause();

    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function mudarTipoServico(btn) {
    const tipo = btn.getAttribute('data-tipo');

    document.querySelectorAll('.modal-tipo .tipo-btn').forEach(b => {
        b.classList.remove('ativo');
    });
    btn.classList.add('ativo');

    // Pega o ID do serviço do modal aberto
    const servicoId = Object.keys(servicosData).find(id => {
        return servicosData[id].titulo === document.getElementById('modalTitulo').textContent;
    });

    atualizarConteudoModal(servicoId, tipo);
}

function atualizarConteudoModal(servicoId, tipo) {
    const servico = servicosData[servicoId];
    const conteudo = servico[tipo];

    const html = `
        <p class="modal-explicacao">${conteudo.descricao}</p>
        <div class="modal-skills">
            ${conteudo.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
    `;

    document.getElementById('modalConteudo').innerHTML = html;
}

// Fechar modal ao clicar fora
document.addEventListener('click', function(e) {
    const modal = document.getElementById('servicoModal');
    if (modal && e.target === modal) {
        fecharServicoModal();
    }
});

// Fechar modal com ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        fecharServicoModal();
    }
});