// shared.js — Injects sidebar, topbar, handles dark mode & mobile nav

const NAV_ITEMS = [
  { icon: '⊞', label: 'Dashboard',    href: '../index.html' },
  { icon: '🛍', label: 'Sales & POS', href: 'sales.html' },
  { icon: '🖨', label: 'Print Jobs',  href: 'jobs.html' },
  { icon: '📦', label: 'Inventory',   href: 'inventory.html' },
  { icon: '👥', label: 'Customers',   href: 'customers.html' },
  { icon: '💳', label: 'Transactions',href: 'transactions.html' },
  { icon: '📊', label: 'Reports',     href: 'reports.html' },
  { icon: '⚙️', label: 'Settings',   href: 'settings.html' },
];

function buildShell(activePage) {
  const navHTML = NAV_ITEMS.map(item => {
    const active = item.label === activePage ? ' active' : '';
    return `<a href="${item.href}" class="nav-item${active}">
      <span>${item.icon}</span><span>${item.label}</span>
    </a>`;
  }).join('');

  document.body.innerHTML = `
    <div class="sidebar-overlay" id="sidebarOverlay"></div>
    <div class="app-shell">
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-logo">
          <div class="logo-icon">🖨</div>
          <span class="logo-text">PrintFlow</span>
        </div>
        <nav class="sidebar-nav">${navHTML}</nav>
        <div class="sidebar-user">
          <div class="user-row">
            <div class="avatar">SA</div>
            <div class="user-info">
              <div class="user-name">System Admin</div>
              <div class="user-role">Administrator</div>
            </div>
          </div>
        </div>
      </aside>
      <div class="main-wrap">
        <header class="topbar">
          <button class="topbar-btn menu-btn" id="menuBtn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <div class="topbar-spacer"></div>
          <button class="topbar-btn" id="dark-toggle" title="Toggle dark mode">
            <svg id="dark-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          </button>
          <button class="topbar-btn notif">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <span class="notif-dot"></span>
          </button>
          <div class="avatar" style="cursor:pointer">SA</div>
        </header>
        <main class="page-content" id="pageContent"></main>
      </div>
    </div>
  ` + document.body.innerHTML;

  // Dark mode
  const saved = localStorage.getItem('pf_dark');
  if (saved === '1') document.documentElement.classList.add('dark');
  document.getElementById('dark-toggle').addEventListener('click', () => {
    const on = document.documentElement.classList.toggle('dark');
    localStorage.setItem('pf_dark', on ? '1' : '0');
  });

  // Mobile sidebar
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  document.getElementById('menuBtn').addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });
}

// Modal helpers
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function initModals() {
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });
}

// Format helpers
function fmt(n) {
  return '₦' + Number(n).toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}
