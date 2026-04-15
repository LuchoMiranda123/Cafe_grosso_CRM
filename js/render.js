/* ================================================
   ATC – Render Functions
   ================================================ */

/* --- SVG Icons --- */
const ICONS = {
  whatsapp: '<svg class="w-3 h-3 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z"></path></svg>',
  webchat: '<svg class="w-3 h-3 text-stone-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>',
  whatsappFull: '<svg class="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z"></path></svg> WhatsApp',
  webchatFull: '<svg class="w-3 h-3 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg> Web Chat'
};

/* --- Helpers --- */
function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

function getStatusBadgeClasses(status) {
  switch (status) {
    case 'resuelto': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    case 'curso':    return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'escalado': return 'bg-rose-50 text-rose-600 border-rose-100';
    case 'nuevo':    return 'bg-blue-50 text-blue-600 border-blue-100';
    default:         return 'bg-stone-50 text-stone-600 border-stone-100';
  }
}

/* --- Conversation List --- */
function renderConvoList() {
  const listEl = document.getElementById('convo-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  mockData.forEach(convo => {
    const isActive = convo.id === currentConvoId;
    const badgeClass = getStatusBadgeClasses(convo.status);
    const channelIcon = convo.channel === 'WhatsApp' ? ICONS.whatsapp : ICONS.webchat;

    const div = document.createElement('div');
    div.className = `p-3 sm:p-4 border-b border-stone-100 cursor-pointer transition-colors ${
      isActive
        ? 'bg-brand-50 border-l-4 border-l-brand-500'
        : 'hover:bg-stone-50 border-l-4 border-l-transparent'
    }`;
    div.onclick = () => selectConvo(convo.id);

    div.innerHTML = `
      <div class="flex justify-between items-start mb-1 gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="font-bold text-sm text-stone-800 truncate">${convo.customerName}</span>
          ${channelIcon}
        </div>
        <span class="text-[10px] text-stone-400 font-medium flex-shrink-0">${convo.lastTime}</span>
      </div>
      <p class="text-xs text-stone-500 truncate mb-2">${convo.topic}</p>
      <div class="flex gap-1">
        <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${badgeClass}">${convo.statusLabel}</span>
      </div>
    `;
    listEl.appendChild(div);
  });
}

/* --- Chat View --- */
function renderChat() {
  const convo = mockData.find(c => c.id === currentConvoId);
  if (!convo) return;

  // Header
  const nameEl = document.getElementById('chat-name');
  const avatarEl = document.getElementById('chat-avatar');
  const channelEl = document.getElementById('chat-channel');
  const statusEl = document.getElementById('chat-header-status');

  if (nameEl) nameEl.textContent = convo.customerName;
  if (avatarEl) avatarEl.textContent = getInitials(convo.customerName);
  if (channelEl) {
    channelEl.innerHTML = convo.channel === 'WhatsApp' ? ICONS.whatsappFull : ICONS.webchatFull;
  }
  if (statusEl) {
    statusEl.textContent = convo.statusLabel;
    statusEl.className = `text-xs font-medium px-2 py-0.5 rounded border ${getStatusBadgeClasses(convo.status)}`;
  }

  // Messages
  const chatEl = document.getElementById('chat-messages');
  if (!chatEl) return;
  chatEl.innerHTML = '';

  convo.messages.forEach(msg => {
    const wrapper = document.createElement('div');
    wrapper.className = 'flex flex-col w-full fade-in';

    if (msg.sender === 'system') {
      wrapper.innerHTML = `
        <div class="mx-auto my-2 bg-rose-50 border border-rose-100 text-rose-600 text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm text-center max-w-full">
          <svg class="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span class="break-words">${msg.text}</span>
        </div>`;
    } else if (msg.sender === 'customer') {
      wrapper.innerHTML = `
        <div class="self-start max-w-[85%] sm:max-w-[75%] mb-1">
          <div class="bg-white border border-stone-200 text-stone-800 px-3 sm:px-4 py-2 rounded-2xl rounded-tl-sm shadow-sm text-sm break-words">${msg.text}</div>
          <span class="text-[10px] text-stone-400 mt-1 ml-1">${msg.time}</span>
        </div>`;
    } else if (msg.sender === 'ai') {
      wrapper.innerHTML = `
        <div class="self-end max-w-[85%] sm:max-w-[75%] mb-1 flex flex-col items-end">
          <div class="flex items-center gap-1 mb-1 mr-1">
            <svg class="w-3 h-3 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <span class="text-[10px] font-bold text-amber-600">ATC IA</span>
          </div>
          <div class="bg-amber-50 border border-amber-200 text-amber-900 px-3 sm:px-4 py-2 rounded-2xl rounded-tr-sm shadow-sm text-sm break-words">${msg.text}</div>
          <span class="text-[10px] text-stone-400 mt-1 mr-1">${msg.time}</span>
        </div>`;
    } else if (msg.sender === 'human') {
      wrapper.innerHTML = `
        <div class="self-end max-w-[85%] sm:max-w-[75%] mb-1 flex flex-col items-end">
          <div class="flex items-center gap-1 mb-1 mr-1">
            <svg class="w-3 h-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            <span class="text-[10px] font-bold text-blue-600">Asesor Humano</span>
          </div>
          <div class="bg-blue-50 border border-blue-200 text-blue-900 px-3 sm:px-4 py-2 rounded-2xl rounded-tr-sm shadow-sm text-sm break-words">${msg.text}</div>
          <span class="text-[10px] text-stone-400 mt-1 mr-1">${msg.time}</span>
        </div>`;
    }
    chatEl.appendChild(wrapper);
  });

  setTimeout(() => { chatEl.scrollTop = chatEl.scrollHeight; }, 50);
}

/* --- Context / CRM Panel --- */
function renderContextPanel() {
  const convo = mockData.find(c => c.id === currentConvoId);
  if (!convo) return;

  const phoneEl = document.getElementById('lead-phone');
  const ownerEl = document.getElementById('lead-owner');
  const selectEl = document.getElementById('lead-status-select');
  const tagsEl = document.getElementById('lead-tags');
  const ruleEl = document.getElementById('lead-rule');
  const timelineEl = document.getElementById('lead-timeline');

  if (phoneEl) phoneEl.textContent = convo.phone;

  if (ownerEl) {
    ownerEl.textContent = convo.owner;
    ownerEl.className = convo.owner.includes('IA')
      ? 'text-xs font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200'
      : 'text-xs font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-200';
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
