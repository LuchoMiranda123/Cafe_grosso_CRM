/* ================================================
   ATC – App Logic & Event Handlers
   ================================================ */

/* --- State --- */
let currentConvoId = 'c5';
let isAgentActive = true;
let currentMobileView = 'list'; // list | chat | context
let currentView = 'conversaciones'; // conversaciones | leads | config | panel

/* --- Switch Main View --- */
function showView(viewName) {
  currentView = viewName;

  const views = ['conversaciones', 'leads', 'config', 'panel'];
  views.forEach(v => {
    const el = document.getElementById('view-' + v);
    if (el) el.classList.add('hidden');
  });

  const active = document.getElementById('view-' + viewName);
  if (active) active.classList.remove('hidden');

  // Update sidebar nav active state
  document.querySelectorAll('[data-view-nav]').forEach(link => {
    const isActive = link.dataset.viewNav === viewName;
    link.className = link.className
      .replace('bg-brand-50 text-brand-600 font-medium', '')
      .replace('text-stone-600 hover:bg-stone-50 hover:text-brand-600', '')
      .trim();
    if (isActive) {
      link.classList.add('bg-brand-50', 'text-brand-600', 'font-medium');
    } else {
      link.classList.add('text-stone-600', 'hover:bg-stone-50', 'hover:text-brand-600');
    }
  });

  // Update header title
  const titles = {
    conversaciones: 'Bandeja de Entrada',
    leads:          'Leads',
    config:         'Configuración',
    panel:          'Panel General',
  };
  const headerTitle = document.getElementById('header-title');
  if (headerTitle) headerTitle.textContent = titles[viewName] || '';

  closeSidebar();
}

/* --- Select Conversation --- */
function selectConvo(id) {
  currentConvoId = id;
  renderConvoList();
  renderChat();
  renderContextPanel();

  // On mobile, switch to chat view
  if (window.innerWidth < 1024) {
    showMobileView('chat');
  }
}

/* --- Toggle Agent --- */
function toggleAgent() {
  isAgentActive = !isAgentActive;

  const toggleDot = document.getElementById('agent-toggle-dot');
  const toggleBg = document.getElementById('agent-toggle');
  const toggleText = document.getElementById('agent-toggle-text');
  const warningBanner = document.getElementById('agent-paused-warning');
  const sidebarStatus = document.getElementById('sidebar-agent-status');

  if (isAgentActive) {
    toggleDot.classList.add('translate-x-6');
    toggleDot.classList.remove('translate-x-1');
    toggleBg.classList.add('bg-emerald-500');
    toggleBg.classList.remove('bg-stone-300');
    if (toggleText) {
      toggleText.textContent = 'IA Operativa';
      toggleText.classList.remove('text-amber-600');
    }
    if (warningBanner) warningBanner.classList.add('hidden');
    if (sidebarStatus) {
      sidebarStatus.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Activo';
      sidebarStatus.className = 'flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100';
    }
  } else {
    toggleDot.classList.remove('translate-x-6');
    toggleDot.classList.add('translate-x-1');
    toggleBg.classList.remove('bg-emerald-500');
    toggleBg.classList.add('bg-stone-300');
    if (toggleText) {
      toggleText.textContent = 'IA Pausada';
      toggleText.classList.add('text-amber-600');
    }
    if (warningBanner) warningBanner.classList.remove('hidden');
    if (sidebarStatus) {
      sidebarStatus.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-stone-400"></span> Pausado';
      sidebarStatus.className = 'flex items-center gap-1 text-xs font-medium text-stone-600 bg-stone-100 px-2 py-1 rounded-md border border-stone-200';
    }
  }
}

/* --- Mobile View Management --- */
function showMobileView(view) {
  currentMobileView = view;

  const listCol = document.getElementById('col-list');
  const chatCol = document.getElementById('col-chat');
  const contextCol = document.getElementById('col-context');

  // On desktop, all visible — skip mobile logic
  if (window.innerWidth >= 1024) return;

  // Hide all
  [listCol, chatCol, contextCol].forEach(el => {
    if (el) {
      el.classList.add('hidden');
      el.classList.remove('flex');
    }
  });

  // Show requested
  const target = view === 'list' ? listCol : view === 'chat' ? chatCol : contextCol;
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('flex');
  }

  // Update bottom nav
  document.querySelectorAll('.mobile-tab').forEach(tab => {
    const tabView = tab.dataset.view;
    if (tabView === view) {
      tab.classList.add('text-brand-600');
      tab.classList.remove('text-stone-400');
    } else {
      tab.classList.remove('text-brand-600');
      tab.classList.add('text-stone-400');
    }
  });
}

/* --- Sidebar Toggle (Mobile) --- */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (sidebar && overlay) {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
  }
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
}

/* --- Handle Resize --- */
function handleResize() {
  const w = window.innerWidth;
  const listCol = document.getElementById('col-list');
  const chatCol = document.getElementById('col-chat');
  const contextCol = document.getElementById('col-context');
  const mobileNav = document.getElementById('mobile-nav');
  const sidebar = document.getElementById('sidebar');

  if (w >= 1024) {
    // Desktop: show all columns
    [listCol, chatCol, contextCol].forEach(el => {
      if (el) {
        el.classList.remove('hidden');
        el.classList.add('flex');
      }
    });
    if (mobileNav) mobileNav.classList.add('hidden');
    // Remove mobile sidebar classes
    if (sidebar) {
      sidebar.classList.remove('sidebar-mobile', 'open', 'fixed', 'inset-y-0', 'left-0', 'z-50');
    }
    closeSidebar();
  } else {
    // Mobile/tablet: show single view
    if (mobileNav) mobileNav.classList.remove('hidden');
    if (sidebar) {
      sidebar.classList.add('sidebar-mobile', 'fixed', 'inset-y-0', 'left-0', 'z-50');
    }
    showMobileView(currentMobileView);
  }
}

/* --- Init --- */
document.addEventListener('DOMContentLoaded', () => {
  renderConvoList();
  renderChat();
  renderContextPanel();
  renderLeadsView();
  renderConfigView();

  // Sidebar view navigation
  document.querySelectorAll('[data-view-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showView(link.dataset.viewNav);
    });
  });

  // Agent toggle
  const agentToggle = document.getElementById('agent-toggle');
  if (agentToggle) agentToggle.addEventListener('click', toggleAgent);

  // Demo mode
  const demoBtn = document.getElementById('demo-mode-btn');
  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      alert('Modo Demo: Esta vista presenta datos simulados para demostrar la capacidad operativa de la plataforma ATC en un entorno gastronómico.');
    });
  }

  // Lead status change
  const leadSelect = document.getElementById('lead-status-select');
  if (leadSelect) {
    leadSelect.addEventListener('change', (e) => {
      const convo = mockData.find(c => c.id === currentConvoId);
      if (convo) {
        convo.leadStatus = e.target.value;
        convo.timeline.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: `Estado manual cambiado a: ${e.target.options[e.target.selectedIndex].text}`
        });
        renderContextPanel();
      }
    });
  }

  // Sidebar overlay close
  const overlay = document.getElementById('sidebar-overlay');
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Mobile tabs
  document.querySelectorAll('.mobile-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      showMobileView(tab.dataset.view);
    });
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger-btn');
  if (hamburger) hamburger.addEventListener('click', toggleSidebar);

  // Mobile back buttons
  document.querySelectorAll('.back-to-list').forEach(btn => {
    btn.addEventListener('click', () => showMobileView('list'));
  });

  document.querySelectorAll('.show-context').forEach(btn => {
    btn.addEventListener('click', () => showMobileView('context'));
  });

  // Initial responsive setup
  handleResize();
  window.addEventListener('resize', handleResize);
});
