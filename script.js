/**
 * ==========================================================================
 * Script Principal — Portfólio Leonardo Souza
 * Vanilla JS puro: menu mobile, destaque de seção ativa e modal de projetos.
 * Nota: Nenhuma animação de opacidade inicial é aplicada aos elementos.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initActiveNavHighlight();
  initProjectModal();
});

/* ==========================================================================
   1. MENU HAMBÚRGUER (MOBILE)
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  const setMenuState = (isOpen) => {
    mobileMenu.classList.toggle('hidden', !isOpen);
    iconMenu?.classList.toggle('hidden', isOpen);
    iconClose?.classList.toggle('hidden', !isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
  };

  menuBtn.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
    setMenuState(!isCurrentlyOpen);
  });

  // Fecha o menu ao selecionar uma seção
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  // Fecha com tecla Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenuState(false);
    }
  });

  // Garante fechamento ao redimensionar para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
      setMenuState(false);
    }
  });
}

/* ==========================================================================
   2. DESTAQUE DO LINK ATIVO NA NAVBAR CONFORME ROLAGEM
   ========================================================================== */
function initActiveNavHighlight() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = '';

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('nav-link-active', isMatch);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* ==========================================================================
   3. MODAL DE DETALHES DOS PROJETOS
   ========================================================================== */
const PROJECTS_DATA = {
  klop: {
    category: 'Sistema Web • Gestão',
    title: 'KLOP — Sistema de Gestão de Estoque',
    problem:
      'Pequenas operações enfrentam rupturas de estoque, divergências em entradas/saídas e falta de visibilidade rápida sobre itens críticos.',
    solution:
      'Desenvolvimento de uma aplicação web completa em PHP e MySQL com arquitetura organizada, indicadores visuais de nível de estoque (semáforo) e registro seguro de movimentações.',
    highlights: [
      'Dashboard com semáforo de estoque (normal, atenção e crítico)',
      'Controle transacional de entradas e saídas para integridade dos saldos',
      'CRUD completo de produtos e categorias com validações',
      'Autenticação e controle de acesso por perfil de usuário',
    ],
    tags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'SQL', 'XAMPP'],
  },
  eda: {
    category: 'Dados & Analytics',
    title: 'Análise Exploratória de Dados',
    problem:
      'Bases de dados brutas frequentemente apresentam valores ausentes, duplicidades e formatos inconsistentes que impedem a tomada de decisão confiável.',
    solution:
      'Pipeline de tratamento, padronização e análise exploratória utilizando Python (Pandas) e consultas SQL estruturadas para extrair métricas e responder perguntas de negócio.',
    highlights: [
      'Limpeza, tratamento de nulos e padronização de colunas',
      'Agregações e cruzamentos analíticos em SQL e Pandas',
      'Identificação de padrões, outliers e tendências relevantes',
      'Documentação clara dos insights para apoio à tomada de decisão',
    ],
    tags: ['Python', 'Pandas', 'SQL', 'SQLite', 'Google Colab', 'BI'],
  },
  automation: {
    category: 'Automação & APIs',
    title: 'Automação de Fluxos e Processos',
    problem:
      'Rotinas operacionais manuais e repetitivas consomem tempo da equipe e aumentam o risco de falhas humanas na transferência de informações entre sistemas.',
    solution:
      'Criação de fluxos automatizados no n8n integrando APIs REST, webhooks e bancos de dados para executar tarefas de forma contínua e padronizada.',
    highlights: [
      'Orquestração visual de fluxos com gatilhos via Webhook e agendamento',
      'Consumo e transformação de dados JSON entre APIs externas',
      'Tratamento de erros e notificações automáticas de status',
      'Ambiente reproduzível rodando em containers Docker',
    ],
    tags: ['n8n', 'APIs REST', 'Webhooks', 'Docker', 'Linux'],
  },
};

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('close-project-modal');
  const closeSecondaryBtn = document.getElementById('modal-close-secondary');
  const openButtons = document.querySelectorAll('.open-project-modal');

  if (!modal || !openButtons.length) return;

  const elCategory = document.getElementById('modal-category');
  const elTitle = document.getElementById('modal-title');
  const elProblem = document.getElementById('modal-problem');
  const elSolution = document.getElementById('modal-solution');
  const elHighlights = document.getElementById('modal-highlights');
  const elTags = document.getElementById('modal-tags');

  const openModal = (projectId) => {
    const project = PROJECTS_DATA[projectId];
    if (!project) return;

    elCategory.textContent = project.category;
    elTitle.textContent = project.title;
    elProblem.textContent = project.problem;
    elSolution.textContent = project.solution;

    elHighlights.innerHTML = project.highlights
      .map((item) => `<li>${item}</li>`)
      .join('');

    elTags.innerHTML = project.tags
      .map(
        (tag) =>
          `<span class="px-2.5 py-1 text-xs font-medium text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-md">${tag}</span>`
      )
      .join('');

    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-project-id'));
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  closeSecondaryBtn?.addEventListener('click', closeModal);

  // Fecha ao clicar fora da caixa do modal
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Fecha com tecla Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}
