/* ================================================
   ATC – Render Functions
   ================================================ */

/* --- SVG Icons --- */
const ICONS = {
  whatsapp: '<svg class="w-3 h-3 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z"/></svg>',
  instagram: '<svg class="w-3 h-3 flex-shrink-0" style="color:#E1306C" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
  whatsappFull: '<svg class="w-3 h-3 text-green-500 mr-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z"/></svg> WhatsApp',
  instagramFull: '<svg class="w-3 h-3 mr-1" style="color:#E1306C" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> Instagram'
};

/* --- Helpers --- */
function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

function getStatusBadgeClasses(status) {
  switch (status) {
    case 'resuelto':   return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    case 'curso':      return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'escalado':   return 'bg-rose-50 text-rose-600 border-rose-100';
    case 'nuevo':      return 'bg-blue-50 text-blue-600 border-blue-100';
    case 'interesado': return 'bg-violet-50 text-violet-600 border-violet-100';
    case 'cerrado':    return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    default:           return 'bg-stone-50 text-stone-600 border-stone-100';
  }
}

function getChannelIcon(channel) {
  return channel === 'WhatsApp' ? ICONS.whatsapp : ICONS.instagram;
}

function getChannelIconFull(channel) {
  return channel === 'WhatsApp' ? ICONS.whatsappFull : ICONS.instagramFull;
}

/* ================================================
   CONVERSATION LIST
   ================================================ */
function renderConvoList() {
  const listEl = document.getElementById('convo-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  mockData.forEach(convo => {
    const isActive = convo.id === currentConvoId;
    const badgeClass = getStatusBadgeClasses(convo.status);

    const div = document.createElement('div');
    div.className = `p-3 sm:p-4 border-b border-stone-100 cursor-pointer transition-colors ${
      isActive
        ? 'bg-brand-50 border-l-4 border-l-brand-500'
        : 'hover:bg-stone-50 border-l-4 border-l-transparent'
    }`;
    div.onclick = () => selectConvo(convo.id);

    div.innerHTML = `
      <div class="flex justify-between items-start mb-1 gap-2">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="font-bold text-sm text-stone-800 truncate">${convo.customerName}</span>
          ${getChannelIcon(convo.channel)}
        </div>
        <span class="text-[10px] text-stone-400 font-medium flex-shrink-0">${convo.lastTime}</span>
      </div>
      <p class="text-xs text-stone-500 truncate mb-2">${convo.topic}</p>
      <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${badgeClass}">${convo.statusLabel}</span>
    `;
    listEl.appendChild(div);
  });
}

/* ================================================
   CHAT VIEW
   ================================================ */
function renderChat() {
  const convo = mockData.find(c => c.id === currentConvoId);
  if (!convo) return;

  const nameEl    = document.getElementById('chat-name');
  const avatarEl  = document.getElementById('chat-avatar');
  const channelEl = document.getElementById('chat-channel');
  const statusEl  = document.getElementById('chat-header-status');

  if (nameEl)    nameEl.textContent = convo.customerName;
  if (avatarEl)  avatarEl.textContent = getInitials(convo.customerName);
  if (channelEl) channelEl.innerHTML = getChannelIconFull(convo.channel);
  if (statusEl) {
    statusEl.textContent = convo.statusLabel;
    statusEl.className = `text-xs font-medium px-2 py-0.5 rounded border ${getStatusBadgeClasses(convo.status)}`;
  }

  const chatEl = document.getElementById('chat-messages');
  if (!chatEl) return;
  chatEl.innerHTML = '';

  convo.messages.forEach(msg => {
    const wrapper = document.createElement('div');
    wrapper.className = 'flex flex-col w-full fade-in';

    if (msg.sender === 'system') {
      wrapper.innerHTML = `
        <div class="mx-auto my-2 bg-rose-50 border border-rose-100 text-rose-600 text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm text-center max-w-[90%]">
          <svg class="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span class="break-words">${msg.text}</span>
        </div>`;
    } else if (msg.sender === 'customer') {
      wrapper.innerHTML = `
        <div class="self-start max-w-[82%] sm:max-w-[72%] mb-0.5">
          <div class="bg-white border border-stone-200 text-stone-800 px-3 sm:px-4 py-2 rounded-2xl rounded-tl-sm shadow-sm text-sm break-words leading-relaxed">${msg.text}</div>
          <span class="text-[10px] text-stone-400 mt-1 ml-1 block">${msg.time}</span>
        </div>`;
    } else if (msg.sender === 'ai') {
      wrapper.innerHTML = `
        <div class="self-end max-w-[82%] sm:max-w-[72%] mb-0.5 flex flex-col items-end">
          <div class="flex items-center gap-1 mb-1 mr-1">
            <svg class="w-3 h-3 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            <span class="text-[10px] font-bold text-amber-600">ATC IA</span>
          </div>
          <div class="bg-amber-50 border border-amber-200 text-amber-900 px-3 sm:px-4 py-2 rounded-2xl rounded-tr-sm shadow-sm text-sm break-words leading-relaxed whitespace-pre-line">${msg.text}</div>
          <span class="text-[10px] text-stone-400 mt-1 mr-1 block">${msg.time}</span>
        </div>`;
    } else if (msg.sender === 'human') {
      wrapper.innerHTML = `
        <div class="self-end max-w-[82%] sm:max-w-[72%] mb-0.5 flex flex-col items-end">
          <div class="flex items-center gap-1 mb-1 mr-1">
            <svg class="w-3 h-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            <span class="text-[10px] font-bold text-blue-600">Asesor Humano</span>
          </div>
          <div class="bg-blue-50 border border-blue-200 text-blue-900 px-3 sm:px-4 py-2 rounded-2xl rounded-tr-sm shadow-sm text-sm break-words leading-relaxed whitespace-pre-line">${msg.text}</div>
          <span class="text-[10px] text-stone-400 mt-1 mr-1 block">${msg.time}</span>
        </div>`;
    }
    chatEl.appendChild(wrapper);
  });

  setTimeout(() => { chatEl.scrollTop = chatEl.scrollHeight; }, 50);
}

/* ================================================
   CONTEXT / CRM PANEL
   ================================================ */
function renderContextPanel() {
  const convo = mockData.find(c => c.id === currentConvoId);
  if (!convo) return;

  const phoneEl    = document.getElementById('lead-phone');
  const ownerEl    = document.getElementById('lead-owner');
  const selectEl   = document.getElementById('lead-status-select');
  const tagsEl     = document.getElementById('lead-tags');
  const ruleEl     = document.getElementById('lead-rule');
  const timelineEl = document.getElementById('lead-timeline');

  if (phoneEl) phoneEl.textContent = convo.phone;

  if (ownerEl) {
    ownerEl.textContent = convo.owner;
    ownerEl.className = convo.owner.includes('IA')
      ? 'text-xs font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 truncate max-w-[130px]'
      : 'text-xs font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-200 truncate max-w-[130px]';
  }

  if (selectEl) selectEl.value = convo.leadStatus;

  if (tagsEl) {
    tagsEl.innerHTML = '';
    convo.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'px-2 py-1 bg-stone-100 text-stone-600 text-[10px] rounded border border-stone-200 font-medium';
      span.textContent = tag;
      tagsEl.appendChild(span);
    });
  }

  if (ruleEl) ruleEl.textContent = convo.rule;

  if (timelineEl) {
    timelineEl.innerHTML = '';
    convo.timeline.forEach((item, index) => {
      const isLast = index === convo.timeline.length - 1;
      const div = document.createElement('div');
      div.className = 'relative fade-in';
      div.innerHTML = `
        <div class="absolute -left-[21px] mt-1.5 w-2.5 h-2.5 rounded-full ${isLast ? 'bg-brand-500 ring-2 ring-brand-200' : 'bg-stone-300'}"></div>
        <p class="text-[11px] text-stone-400 font-medium mb-0.5">${item.time}</p>
        <p class="text-xs ${isLast ? 'text-stone-800 font-medium' : 'text-stone-500'}">${item.text}</p>
      `;
      timelineEl.appendChild(div);
    });
  }
}

/* ================================================
   LEADS VIEW
   ================================================ */
function renderLeadsView() {
  const container = document.getElementById('leads-table-body');
  if (!container) return;
  container.innerHTML = '';

  const statusLabels = {
    nuevo:      { label: 'Lead Nuevo',          cls: 'bg-blue-50 text-blue-600 border-blue-100' },
    interesado: { label: 'Interesado',           cls: 'bg-violet-50 text-violet-600 border-violet-100' },
    escalado:   { label: 'Esperando Humano',     cls: 'bg-rose-50 text-rose-600 border-rose-100' },
    cerrado:    { label: 'Cerrado / Convertido', cls: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  };

  leadsData.forEach(lead => {
    const st = statusLabels[lead.status] || { label: lead.status, cls: 'bg-stone-50 text-stone-600 border-stone-100' };
    const chIcon = lead.channel === 'WhatsApp'
      ? '<span class="flex items-center gap-1 text-green-600 font-medium"><svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z"/></svg>WhatsApp</span>'
      : '<span class="flex items-center gap-1 font-medium" style="color:#E1306C"><svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>Instagram</span>';

    const tr = document.createElement('tr');
    tr.className = 'border-b border-stone-100 hover:bg-stone-50 transition-colors';
    tr.innerHTML = `
      <td class="px-4 py-3 min-w-0">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600 flex-shrink-0">${getInitials(lead.name)}</div>
          <div class="min-w-0">
            <p class="text-sm font-semibold text-stone-800 truncate">${lead.name}</p>
            <p class="text-xs text-stone-400 font-mono truncate">${lead.phone}</p>
          </div>
        </div>
      </td>
      <td class="px-4 py-3 text-xs text-stone-600 hidden md:table-cell">${chIcon}</td>
      <td class="px-4 py-3 max-w-[140px]">
        <p class="text-xs text-stone-700 truncate">${lead.topic}</p>
      </td>
      <td class="px-4 py-3">
        <span class="text-[10px] font-bold px-2 py-0.5 rounded border ${st.cls} whitespace-nowrap">${st.label}</span>
      </td>
      <td class="px-4 py-3 text-xs text-stone-500 hidden lg:table-cell truncate max-w-[120px]">${lead.owner}</td>
      <td class="px-4 py-3 text-xs text-stone-400 hidden sm:table-cell">${lead.date}</td>
      <td class="px-4 py-3">
        <div class="flex gap-1.5 flex-wrap">
          ${lead.tags.map(t => `<span class="text-[9px] px-1.5 py-0.5 bg-stone-100 text-stone-500 rounded border border-stone-200">${t}</span>`).join('')}
        </div>
      </td>
    `;
    container.appendChild(tr);
  });

  /* KPIs */
  const total      = leadsData.length;
  const nuevos     = leadsData.filter(l => l.status === 'nuevo').length;
  const escalados  = leadsData.filter(l => l.status === 'escalado').length;
  const cerrados   = leadsData.filter(l => l.status === 'cerrado').length;
  const instagram  = leadsData.filter(l => l.channel === 'Instagram').length;
  const whatsapp   = leadsData.filter(l => l.channel === 'WhatsApp').length;

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('leads-kpi-total',     total);
  set('leads-kpi-nuevos',    nuevos);
  set('leads-kpi-escalados', escalados);
  set('leads-kpi-cerrados',  cerrados);
  set('leads-kpi-ig',        instagram);
  set('leads-kpi-wa',        whatsapp);
}

/* ================================================
   CONFIGURACIÓN VIEW
   ================================================ */
function renderConfigView() {
  const container = document.getElementById('config-content');
  if (!container) return;

  container.innerHTML = `
    <!-- Sección: Información del negocio -->
    <div class="bg-white border border-stone-200 rounded-xl shadow-sm p-5 sm:p-6">
      <div class="flex items-center gap-3 mb-5">
        <div class="w-9 h-9 bg-brand-50 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
        </div>
        <div>
          <h3 class="font-bold text-stone-800">Información del Negocio</h3>
          <p class="text-xs text-stone-500">Datos del establecimiento conectado a la IA</p>
        </div>
      </div>
      <div class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-stone-500 mb-1">Nombre del negocio</label>
            <input type="text" value="Café Grosso" class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500">
          </div>
          <div>
            <label class="block text-xs font-medium text-stone-500 mb-1">Rubro</label>
            <input type="text" value="Cafetería / Gastronomía" class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500">
          </div>
          <div>
            <label class="block text-xs font-medium text-stone-500 mb-1">País</label>
            <input type="text" value="Perú" class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500">
          </div>
          <div>
            <label class="block text-xs font-medium text-stone-500 mb-1">Teléfono de negocio</label>
            <input type="text" value="+51 987 654 321" class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500">
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-stone-500 mb-1">Horarios de atención</label>
          <input type="text" value="Lunes a Sábado 8:00–22:00 hs | Domingo 9:00–20:00 hs" class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500">
        </div>
      </div>
    </div>

    <!-- Sección: Canales activos -->
    <div class="bg-white border border-stone-200 rounded-xl shadow-sm p-5 sm:p-6">
      <div class="flex items-center gap-3 mb-5">
        <div class="w-9 h-9 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/></svg>
        </div>
        <div>
          <h3 class="font-bold text-stone-800">Canales Activos</h3>
          <p class="text-xs text-stone-500">Canales donde la IA recibe y responde mensajes</p>
        </div>
      </div>
      <div class="space-y-3">
        <div class="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl">
          <div class="flex items-center gap-3">
            <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z"/></svg>
            <div>
              <p class="text-sm font-semibold text-green-800">WhatsApp Business</p>
              <p class="text-xs text-green-600">+51 987 654 321 · API conectada</p>
            </div>
          </div>
          <span class="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Activo
          </span>
        </div>
        <div class="flex items-center justify-between p-3 bg-pink-50 border border-pink-200 rounded-xl">
          <div class="flex items-center gap-3">
            <svg class="w-5 h-5" style="color:#E1306C" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            <div>
              <p class="text-sm font-semibold" style="color:#9d174d">Instagram Direct</p>
              <p class="text-xs" style="color:#be185d">@cafegrosso · DM automatizado</p>
            </div>
          </div>
          <span class="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Activo
          </span>
        </div>
      </div>
    </div>

    <!-- Sección: Reglas de escalado -->
    <div class="bg-white border border-stone-200 rounded-xl shadow-sm p-5 sm:p-6">
      <div class="flex items-center gap-3 mb-5">
        <div class="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <div>
          <h3 class="font-bold text-stone-800">Reglas de Escalado</h3>
          <p class="text-xs text-stone-500">Cuándo la IA deriva a un humano</p>
        </div>
      </div>
      <div class="space-y-3">
        ${[
          { rule: 'Pedidos corporativos (+10 pax)', desc: 'Escala a asesor comercial', icon: '🏢' },
          { rule: 'Quejas sobre productos o calidad', desc: 'Escala a jefe de turno', icon: '⚠️' },
          { rule: 'Problemas de pago no resueltos', desc: 'Escala a administración', icon: '💳' },
          { rule: 'Solicitud de devolución o reembolso', desc: 'Escala a gerencia', icon: '💰' },
          { rule: 'El cliente solicita hablar con humano', desc: 'Escala automáticamente', icon: '🙋' },
        ].map(r => `
          <div class="flex items-center gap-3 p-3 bg-stone-50 border border-stone-200 rounded-lg">
            <span class="text-lg flex-shrink-0">${r.icon}</span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-stone-800 truncate">${r.rule}</p>
              <p class="text-xs text-stone-500">${r.desc}</p>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-full flex-shrink-0">Activa</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Sección: Configuración del agente -->
    <div class="bg-white border border-stone-200 rounded-xl shadow-sm p-5 sm:p-6">
      <div class="flex items-center gap-3 mb-5">
        <div class="w-9 h-9 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </div>
        <div>
          <h3 class="font-bold text-stone-800">Agente IA</h3>
          <p class="text-xs text-stone-500">Comportamiento y personalidad del bot</p>
        </div>
      </div>
      <div class="space-y-4">
        <div>
          <label class="block text-xs font-medium text-stone-500 mb-1">Tiempo máximo de respuesta</label>
          <select class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500">
            <option selected>Inmediato (menos de 2 segundos)</option>
            <option>Hasta 10 segundos (más natural)</option>
            <option>Hasta 30 segundos (respuesta demorada)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-stone-500 mb-1">Tono de respuesta</label>
          <select class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500">
            <option selected>Amigable y cercano</option>
            <option>Formal y profesional</option>
            <option>Casual y descontracturado</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-stone-500 mb-1">Mensaje de bienvenida</label>
          <textarea rows="3" class="w-full border border-stone-200 bg-stone-50 rounded-lg px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none">¡Hola! 👋 Bienvenido a Café Grosso. Soy el asistente virtual, estoy aquí para ayudarte con el menú, reservas y lo que necesites. ¿En qué te puedo ayudar hoy?</textarea>
        </div>
      </div>
    </div>

    <!-- Sección: Equipo -->
    <div class="bg-white border border-stone-200 rounded-xl shadow-sm p-5 sm:p-6">
      <div class="flex items-center justify-between mb-5">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          </div>
          <div>
            <h3 class="font-bold text-stone-800">Equipo</h3>
            <p class="text-xs text-stone-500">Asesores humanos que reciben escalados</p>
          </div>
        </div>
      </div>
      <div class="space-y-3">
        ${[
          { name: 'Diego Ramos',    role: 'Asesor Comercial',  status: 'Activo' },
          { name: 'Valeria Castro', role: 'Jefa de Turno',     status: 'Activo' },
          { name: 'Carla Méndez',  role: 'Administración',    status: 'Inactivo' },
        ].map(m => `
          <div class="flex items-center gap-3 p-3 bg-stone-50 border border-stone-200 rounded-lg">
            <div class="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600 flex-shrink-0">${m.name.split(' ').map(n=>n[0]).join('')}</div>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-stone-800">${m.name}</p>
              <p class="text-xs text-stone-500">${m.role}</p>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${m.status === 'Activo' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-stone-100 text-stone-500 border-stone-200'}">${m.status}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
