/* ═══════════════════════════════════════════════
   AURA CHAT — script.js
   Full-featured Chat Application Logic
   ═══════════════════════════════════════════════ */

'use strict';

/* ── Data ─────────────────────────────────────── */
const CONTACTS = [
  {
    id: 1,
    name: 'Jordan Lee',
    handle: '@jordanlee',
    avatar: 'https://i.pravatar.cc/150?img=5',
    status: 'online',
    lastSeen: 'Online',
    preview: 'Just shipped the new feature 🚀',
    time: '2m',
    unread: 3,
    isGroup: false,
    messages: [
      { id: 1, from: 'them', text: 'Hey! Did you see the new design system?', time: '10:20 AM' },
      { id: 2, from: 'me',   text: 'Yeah it looks amazing! Love the dark mode.', time: '10:21 AM', status: 'read' },
      { id: 3, from: 'them', text: 'Right? The gradients are 🔥', time: '10:21 AM' },
      { id: 4, from: 'me',   text: 'I was thinking we should implement it in the dashboard too.', time: '10:22 AM', status: 'read' },
      { id: 5, from: 'them', text: 'Absolutely. I can start on that after standup.', time: '10:23 AM' },
      { id: 6, from: 'them', text: 'Just shipped the new feature 🚀', time: '10:35 AM' },
    ]
  },
  {
    id: 2,
    name: 'Sophia Chen',
    handle: '@sophiachen',
    avatar: 'https://i.pravatar.cc/150?img=9',
    status: 'online',
    lastSeen: 'Online',
    preview: 'Can you review my PR when you get a chance?',
    time: '14m',
    unread: 1,
    isGroup: false,
    messages: [
      { id: 1, from: 'them', text: 'Good morning! Hope you\'re doing well ☀️', time: '9:05 AM' },
      { id: 2, from: 'me',   text: 'Morning Sophia! Doing great. You?', time: '9:07 AM', status: 'read' },
      { id: 3, from: 'them', text: 'Pretty good! Super busy with the auth refactor.', time: '9:08 AM' },
      { id: 4, from: 'them', text: 'Can you review my PR when you get a chance?', time: '9:45 AM' },
    ]
  },
  {
    id: 3,
    name: 'Design Team',
    handle: '4 members',
    avatar: null,
    emoji: '🎨',
    status: 'online',
    lastSeen: '2 online',
    preview: 'Marcus: Updated the Figma components',
    time: '1h',
    unread: 0,
    isGroup: true,
    messages: [
      { id: 1, from: 'Marcus', avatar: 'https://i.pravatar.cc/150?img=3', text: 'Morning team! New brand guide is ready.', time: '8:15 AM' },
      { id: 2, from: 'me',   text: 'Awesome! Linking it in the wiki right now.', time: '8:20 AM', status: 'read' },
      { id: 3, from: 'Priya', avatar: 'https://i.pravatar.cc/150?img=47', text: 'Love the new color palette 💜', time: '8:22 AM' },
      { id: 4, from: 'Marcus', avatar: 'https://i.pravatar.cc/150?img=3', text: 'Updated the Figma components', time: '9:00 AM' },
    ]
  },
  {
    id: 4,
    name: 'Kai Tanaka',
    handle: '@kaitanaka',
    avatar: 'https://i.pravatar.cc/150?img=52',
    status: 'away',
    lastSeen: 'Last seen 2h ago',
    preview: 'Let\'s sync up after lunch!',
    time: '2h',
    unread: 0,
    isGroup: false,
    messages: [
      { id: 1, from: 'me',   text: 'Hey Kai, are you free for a call later?', time: '11:10 AM', status: 'read' },
      { id: 2, from: 'them', text: 'Bit tied up with client calls this morning.', time: '11:30 AM' },
      { id: 3, from: 'them', text: 'Let\'s sync up after lunch!', time: '11:31 AM' },
    ]
  },
  {
    id: 5,
    name: 'Dev Sprint 🏃',
    handle: '7 members',
    avatar: null,
    emoji: '🏃',
    status: 'offline',
    lastSeen: '1 online',
    preview: 'Sam: CI/CD pipeline is green ✅',
    time: '3h',
    unread: 0,
    isGroup: true,
    messages: [
      { id: 1, from: 'Sam', avatar: 'https://i.pravatar.cc/150?img=15', text: 'Standups in 5 minutes everyone!', time: '9:55 AM' },
      { id: 2, from: 'me',   text: 'On my way 👍', time: '9:57 AM', status: 'delivered' },
      { id: 3, from: 'Sam', avatar: 'https://i.pravatar.cc/150?img=15', text: 'CI/CD pipeline is green ✅', time: '2:30 PM' },
    ]
  },
  {
    id: 6,
    name: 'Zara Williams',
    handle: '@zarawilliams',
    avatar: 'https://i.pravatar.cc/150?img=44',
    status: 'offline',
    lastSeen: 'Last seen yesterday',
    preview: 'The demo went really well!',
    time: 'Yest',
    unread: 0,
    isGroup: false,
    messages: [
      { id: 1, from: 'them', text: 'How did the client presentation go?', time: 'Yesterday, 4:30 PM' },
      { id: 2, from: 'me',   text: 'It went really well! They loved the new UI.', time: 'Yesterday, 5:00 PM', status: 'read' },
      { id: 3, from: 'them', text: 'The demo went really well!', time: 'Yesterday, 5:02 PM' },
    ]
  },
];

const EMOJI_DATA = {
  smileys:   ['😀','😁','😂','🤣','😃','😄','😅','😆','😉','😊','😋','😎','😍','🥰','😘','😗','🙂','🤗','🤩','😇','🥳','😏','😒','🙄','😕','🤔','😑','😐','😬','🤐','😴','🥱','🤒','😷','🥺','😢','😭','😤','😠','😡'],
  gestures:  ['👋','🤚','🖐','✋','🖖','👌','🤌','🤏','✌️','🤞','🤟','🤘','👈','👉','👆','👇','☝️','👍','👎','✊','👊','🤛','🤜','👏','🙌','🫶','🤲','🤝','🙏','✍️','💅','🦾'],
  hearts:    ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','❤️‍🔥','💔','❣️','💕','💞','💓','💗','💖','💝','💘','💟','☮️','✨','💫','⭐','🌟','💥','🔥','🎉','🎊'],
  nature:    ['🌿','🍀','🌱','🌲','🌳','🌴','🌵','🎋','🍃','🍂','🍁','🍄','🐚','🌾','💐','🌷','🌹','🥀','🌺','🌻','🌸','🌼','🌝','🌛','🌜','🌚','🌕','🌖','🌗','🌘','🌑','🌒','🌓','🌔','☀️','🌤️','⛅','🌦️','🌧️','⛈️'],
  food:      ['🍕','🍔','🌮','🌯','🥙','🧆','🍣','🍱','🍛','🍜','🍝','🍲','🥘','🫕','🫔','🥗','🍿','🧂','🥫','🍱','🧁','🎂','🍰','🍮','🍯','🍭','🍬','🍫','🍩','🍪','🧇','🥞','🧈','🍳','🥚','🧀','🥓'],
  activity:  ['⚽','🏀','🏈','⚾','🎾','🏐','🏉','🥏','🎱','🏓','🏸','🥊','🎯','🪃','🏹','⛳','🎣','🏄','🚴','🧗','🤸','🤼','🤺','🤾','🏋️','🤼','🏊','🧘','⛷️','🏂','🪂','🏇','🎽','🏆','🥇','🥈','🥉','🎮','🕹️'],
};

const AUTO_REPLIES = [
  "That's such a good point! 🙌",
  "Haha yes exactly 😂",
  "On it! Give me a few minutes.",
  "Can we jump on a call later today?",
  "Just saw this — makes total sense.",
  "This is going to be great ✨",
  "Agreed 100% 👍",
  "Let me check and get back to you.",
  "Love this idea! Let's do it.",
  "Sent you a doc with more details.",
  "Working on it right now!",
  "LOL 😅 same",
  "Perfect timing!",
  "Thanks for the heads up!",
  "Okay noted 📝",
];

/* ── State ────────────────────────────────────── */
let state = {
  activeContactId: null,
  filter: 'all',
  searchQuery: '',
  emojiCategory: 'smileys',
  emojiPickerOpen: false,
  contacts: JSON.parse(JSON.stringify(CONTACTS)), // deep copy
  isDark: true,
};

/* ── Load from localStorage ──────────────────── */
function loadStorage() {
  try {
    const saved = localStorage.getItem('auraChat');
    if (saved) {
      const parsed = JSON.parse(saved);
      state.contacts = parsed.contacts || state.contacts;
      state.isDark = parsed.isDark !== undefined ? parsed.isDark : true;
    }
  } catch(e) {}
}

function saveStorage() {
  try {
    localStorage.setItem('auraChat', JSON.stringify({
      contacts: state.contacts,
      isDark: state.isDark,
    }));
  } catch(e) {}
}

/* ── DOM refs ─────────────────────────────────── */
const $ = id => document.getElementById(id);
const contactList    = $('contactList');
const searchInput    = $('searchInput');
const searchClear    = $('searchClear');
const filterTabs     = document.querySelectorAll('.filter-tab');
const emptyState     = $('emptyState');
const chatView       = $('chatView');
const chatHeader     = $('chatHeader');
const headerAvatarImg= $('headerAvatarImg');
const headerStatus   = $('headerStatus');
const headerName     = $('headerName');
const headerSub      = $('headerSub');
const messagesArea   = $('messagesArea');
const typingBar      = $('typingBar');
const typingText     = $('typingText');
const msgInput       = $('msgInput');
const sendBtn        = $('sendBtn');
const emojiBtn       = $('emojiBtn');
const emojiPicker    = $('emojiPicker');
const emojiGrid      = $('emojiGrid');
const fileInput      = $('fileInput');
const attachmentPreview = $('attachmentPreview');
const previewImg     = $('previewImg');
const removeAttachment = $('removeAttachment');
const themeToggleBtn = $('themeToggleBtn');
const settingsBtn    = $('settingsBtn');
const modalOverlay   = $('modalOverlay');
const closeModal     = $('closeModal');
const backBtn        = $('backBtn');
const unreadCount    = $('unreadCount');

/* ── Init ─────────────────────────────────────── */
function init() {
  loadStorage();
  applyTheme();
  renderContactList();
  buildEmojiGrid('smileys');
  attachEventListeners();
  updateUnreadBadge();
}

/* ── Theme ────────────────────────────────────── */
function applyTheme() {
  document.body.classList.toggle('light', !state.isDark);
}

function toggleTheme() {
  state.isDark = !state.isDark;
  applyTheme();
  saveStorage();
  showToast(state.isDark ? '🌙 Dark mode on' : '☀️ Light mode on');
}

/* ── Contact List ────────────────────────────── */
function renderContactList() {
  contactList.innerHTML = '';
  const filtered = getFilteredContacts();
  if (filtered.length === 0) {
    contactList.innerHTML = `<li style="text-align:center;padding:30px;color:var(--text-muted);font-size:13px;">No conversations found</li>`;
    return;
  }
  filtered.forEach((c, i) => {
    const li = document.createElement('li');
    li.className = `contact-item${c.id === state.activeContactId ? ' active' : ''}${c.unread ? ' unread' : ''}`;
    li.dataset.id = c.id;
    li.style.animationDelay = `${i * 40}ms`;

    const avatarHtml = c.isGroup
      ? `<div class="group-avatar">${c.emoji}</div>`
      : `<div class="avatar-wrap">
           <img src="${c.avatar}" alt="${c.name}" class="avatar"/>
           <span class="status-dot ${c.status}"></span>
         </div>`;

    li.innerHTML = `
      ${avatarHtml}
      <div class="contact-details">
        <div class="contact-top">
          <span class="contact-name">${highlight(c.name)}</span>
          <span class="contact-time">${c.time}</span>
        </div>
        <div class="contact-bottom">
          <span class="contact-preview">${c.preview}</span>
          ${c.unread ? `<span class="unread-badge">${c.unread}</span>` : ''}
        </div>
      </div>`;

    li.addEventListener('click', () => openChat(c.id));
    contactList.appendChild(li);
  });
}

function getFilteredContacts() {
  let list = state.contacts;
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(c => c.name.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q));
  }
  if (state.filter === 'unread')  list = list.filter(c => c.unread > 0);
  if (state.filter === 'groups')  list = list.filter(c => c.isGroup);
  return list;
}

function highlight(text) {
  if (!state.searchQuery) return text;
  const re = new RegExp(`(${state.searchQuery.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
  return text.replace(re, '<mark style="background:var(--accent-soft);color:var(--accent);border-radius:2px;">$1</mark>');
}

function updateUnreadBadge() {
  const total = state.contacts.reduce((s, c) => s + c.unread, 0);
  unreadCount.textContent = total;
  unreadCount.style.display = total ? '' : 'none';
}

/* ── Open Chat ────────────────────────────────── */
function openChat(id) {
  state.activeContactId = id;
  const contact = state.contacts.find(c => c.id === id);
  if (!contact) return;

  // Clear unread
  contact.unread = 0;
  updateUnreadBadge();

  // Mobile: hide sidebar
  const sidebar = $('sidebar');
  if (window.innerWidth <= 700) {
    sidebar.classList.add('hidden');
  }

  // Update header
  if (contact.isGroup) {
    headerAvatarImg.parentElement.innerHTML = `<div class="group-avatar" style="width:40px;height:40px;">${contact.emoji}</div>`;
  } else {
    const wrap = headerAvatarImg.parentElement;
    wrap.innerHTML = `<img src="${contact.avatar}" alt="${contact.name}" class="avatar" id="headerAvatarImg"/>
                      <span class="status-dot ${contact.status}" id="headerStatus"></span>`;
  }
  headerName.textContent = contact.name;
  headerSub.textContent  = contact.lastSeen;

  // Render messages
  renderMessages(contact);

  // Show chat view
  emptyState.style.display = 'none';
  chatView.style.display = 'flex';
  renderContactList();

  // Simulate typing after a delay for new conversations
  setTimeout(() => simulateTyping(contact), 4000 + Math.random() * 4000);
}

/* ── Render Messages ──────────────────────────── */
function renderMessages(contact) {
  messagesArea.innerHTML = `<div class="date-separator"><span>Today</span></div>`;
  contact.messages.forEach(msg => {
    appendMessage(msg, contact, false);
  });
  scrollToBottom(false);
}

function appendMessage(msg, contact, animate = true) {
  const isOut = msg.from === 'me';
  const isGroup = contact?.isGroup;

  const row = document.createElement('div');
  row.className = `msg-row ${isOut ? 'out' : 'in'}`;
  if (!animate) row.style.animation = 'none';

  let avatarHtml = '';
  if (!isOut) {
    const src = isGroup
      ? (msg.avatar || `https://i.pravatar.cc/150?img=${20 + Math.floor(Math.random()*30)}`)
      : (contact?.avatar || '');
    avatarHtml = `<img class="msg-avatar" src="${src}" alt=""/>`;
  }

  const statusIcons = {
    'sent':      '<i class="fa-solid fa-check msg-status"></i>',
    'delivered': '<i class="fa-solid fa-check-double msg-status"></i>',
    'read':      '<i class="fa-solid fa-check-double msg-status read"></i>',
  };

  const imgHtml = msg.image
    ? `<img src="${msg.image}" class="bubble-img" alt="attachment" onclick="this.requestFullscreen && this.requestFullscreen()"/>` : '';

  const reactionsHtml = msg.reactions?.length
    ? `<div class="reactions-bar">${msg.reactions.map(r=>`<span class="reaction-chip">${r.emoji} <span>${r.count}</span></span>`).join('')}</div>` : '';

  const senderLabel = (isGroup && !isOut && msg.from !== 'me')
    ? `<span style="font-size:11px;color:var(--accent);font-weight:600;margin-bottom:3px;display:block;">${msg.from}</span>` : '';

  row.innerHTML = `
    ${!isOut ? avatarHtml : ''}
    <div class="bubble-wrap">
      <div class="reaction-popup">
        ${['❤️','😂','👍','😮','😢','🔥'].map(e=>`<button class="react-btn" data-emoji="${e}" onclick="addReaction(this)">${e}</button>`).join('')}
      </div>
      <div class="bubble">
        ${senderLabel}
        ${imgHtml}
        ${msg.text ? msg.text : ''}
      </div>
      ${reactionsHtml}
      <div class="msg-meta">
        <span class="msg-time">${msg.time}</span>
        ${isOut ? (statusIcons[msg.status] || statusIcons['sent']) : ''}
      </div>
    </div>`;

  // store msg id ref
  row.dataset.msgId = msg.id;
  messagesArea.appendChild(row);
}

function scrollToBottom(smooth = true) {
  messagesArea.scrollTo({ top: messagesArea.scrollHeight, behavior: smooth ? 'smooth' : 'instant' });
}

/* ── Send Message ────────────────────────────── */
function sendMessage() {
  const text = msgInput.value.trim();
  const hasAttachment = previewImg.src && attachmentPreview.style.display !== 'none';

  if (!text && !hasAttachment) return;
  if (!state.activeContactId) return;

  const contact = state.contacts.find(c => c.id === state.activeContactId);
  if (!contact) return;

  const msg = {
    id: Date.now(),
    from: 'me',
    text: text || null,
    image: hasAttachment ? previewImg.src : null,
    time: nowTime(),
    status: 'sent',
  };

  contact.messages.push(msg);
  contact.preview = text || '📎 Photo';
  contact.time = 'now';

  appendMessage(msg, contact, true);
  scrollToBottom();

  // Reset
  msgInput.value = '';
  autoResizeInput();
  clearAttachment();
  closeEmojiPicker();
  saveStorage();
  renderContactList();

  // Mark delivered
  setTimeout(() => {
    msg.status = 'delivered';
    updateLastMsgStatus(msg.id, 'delivered');
    saveStorage();
  }, 800);

  // Mark read + schedule reply
  setTimeout(() => {
    msg.status = 'read';
    updateLastMsgStatus(msg.id, 'read');
    saveStorage();
    scheduleReply(contact);
  }, 1500);

  playSound('send');
}

function updateLastMsgStatus(msgId, status) {
  const rows = messagesArea.querySelectorAll('.msg-row.out');
  rows.forEach(row => {
    if (parseInt(row.dataset.msgId) === msgId) {
      const statusEl = row.querySelector('.msg-status');
      if (statusEl) {
        statusEl.className = `fa-solid fa-check-double msg-status${status === 'read' ? ' read' : ''}`;
      }
    }
  });
}

/* ── Simulate typing + reply ──────────────────── */
function scheduleReply(contact) {
  const delay = 1500 + Math.random() * 3000;
  setTimeout(() => showTyping(contact), delay);
  setTimeout(() => {
    hideTyping();
    const reply = {
      id: Date.now(),
      from: contact.isGroup ? contact.name.split(' ')[0] : 'them',
      text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
      time: nowTime(),
    };
    if (state.activeContactId === contact.id) {
      contact.messages.push(reply);
      appendMessage(reply, contact, true);
      scrollToBottom();
      contact.preview = reply.text;
      contact.time = 'now';
      playSound('receive');
      saveStorage();
      renderContactList();
    } else {
      contact.messages.push(reply);
      contact.unread++;
      contact.preview = reply.text;
      contact.time = 'now';
      updateUnreadBadge();
      saveStorage();
      renderContactList();
      showNotificationBadge(contact.name);
    }
  }, delay + 1800 + Math.random() * 1200);
}

function simulateTyping(contact) {
  if (state.activeContactId !== contact.id) return;
  showTyping(contact);
  setTimeout(() => {
    if (state.activeContactId !== contact.id) return;
    hideTyping();
  }, 2000 + Math.random() * 1500);
}

function showTyping(contact) {
  if (state.activeContactId !== contact.id) return;
  typingText.textContent = `${contact.name.split(' ')[0]} is typing…`;
  typingBar.style.display = 'flex';
  scrollToBottom();
}
function hideTyping() {
  typingBar.style.display = 'none';
}

/* ── Reactions ────────────────────────────────── */
function addReaction(btn) {
  const emoji = btn.dataset.emoji;
  const bubbleWrap = btn.closest('.bubble-wrap');
  if (!bubbleWrap) return;

  let bar = bubbleWrap.querySelector('.reactions-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'reactions-bar';
    bubbleWrap.querySelector('.msg-meta').before(bar);
  }

  // Check if already reacted with this emoji
  const existing = [...bar.querySelectorAll('.reaction-chip')].find(c => c.textContent.startsWith(emoji));
  if (existing) {
    const countEl = existing.querySelector('span');
    countEl.textContent = parseInt(countEl.textContent) + 1;
  } else {
    const chip = document.createElement('span');
    chip.className = 'reaction-chip';
    chip.innerHTML = `${emoji} <span>1</span>`;
    bar.appendChild(chip);
  }
  showToast(`Reacted with ${emoji}`);
}
// Make global
window.addReaction = addReaction;

/* ── Emoji Picker ─────────────────────────────── */
function buildEmojiGrid(cat) {
  emojiGrid.innerHTML = '';
  EMOJI_DATA[cat].forEach(e => {
    const cell = document.createElement('span');
    cell.className = 'emoji-cell';
    cell.textContent = e;
    cell.addEventListener('click', () => {
      msgInput.value += e;
      msgInput.focus();
      autoResizeInput();
    });
    emojiGrid.appendChild(cell);
  });
}

function openEmojiPickerUI() {
  state.emojiPickerOpen = !state.emojiPickerOpen;
  emojiPicker.style.display = state.emojiPickerOpen ? 'block' : 'none';
}
function closeEmojiPicker() {
  state.emojiPickerOpen = false;
  emojiPicker.style.display = 'none';
}

/* ── File Attachment ──────────────────────────── */
function handleFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    previewImg.src = ev.target.result;
    attachmentPreview.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

function clearAttachment() {
  previewImg.src = '';
  attachmentPreview.style.display = 'none';
  fileInput.value = '';
}

/* ── Auto-resize textarea ─────────────────────── */
function autoResizeInput() {
  msgInput.style.height = 'auto';
  msgInput.style.height = Math.min(msgInput.scrollHeight, 120) + 'px';
}

/* ── Sound effects (Web Audio API) ───────────── */
let audioCtx;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playSound(type) {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'send') {
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.15);
    } else {
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);
      osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.2);
    }
  } catch(e) {}
}

/* ── Toast ────────────────────────────────────── */
function showToast(msg, duration = 2200) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 250);
  }, duration);
}

function showNotificationBadge(name) {
  showToast(`💬 New message from ${name}`);
}

/* ── Utilities ────────────────────────────────── */
function nowTime() {
  const d = new Date();
  let h = d.getHours(), m = d.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m.toString().padStart(2,'0')} ${ampm}`;
}

/* ── Event Listeners ──────────────────────────── */
function attachEventListeners() {

  // Send on button click
  sendBtn.addEventListener('click', sendMessage);

  // Send on Enter (Shift+Enter for newline)
  msgInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Auto-resize
  msgInput.addEventListener('input', autoResizeInput);

  // Emoji picker
  emojiBtn.addEventListener('click', e => {
    e.stopPropagation();
    openEmojiPickerUI();
  });

  // Emoji category tabs
  document.querySelectorAll('.emoji-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.emoji-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      buildEmojiGrid(tab.dataset.cat);
    });
  });

  // Close emoji picker on outside click
  document.addEventListener('click', e => {
    if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
      closeEmojiPicker();
    }
  });

  // File input
  fileInput.addEventListener('change', handleFileSelect);
  removeAttachment.addEventListener('click', clearAttachment);

  // Search
  searchInput.addEventListener('input', e => {
    state.searchQuery = e.target.value.trim();
    document.querySelector('.search-wrap').classList.toggle('has-query', !!state.searchQuery);
    renderContactList();
  });
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    document.querySelector('.search-wrap').classList.remove('has-query');
    renderContactList();
    searchInput.focus();
  });

  // Filter tabs
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.filter = tab.dataset.filter;
      renderContactList();
    });
  });

  // Theme toggle
  themeToggleBtn.addEventListener('click', toggleTheme);

  // Settings modal
  settingsBtn.addEventListener('click', () => {
    modalOverlay.style.display = 'flex';
  });
  closeModal.addEventListener('click', () => {
    modalOverlay.style.display = 'none';
  });
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) modalOverlay.style.display = 'none';
  });
  document.querySelector('.save-btn').addEventListener('click', () => {
    modalOverlay.style.display = 'none';
    showToast('✅ Profile saved!');
  });

  // Back button (mobile)
  backBtn.addEventListener('click', () => {
    $('sidebar').classList.remove('hidden');
    state.activeContactId = null;
    chatView.style.display = 'none';
    emptyState.style.display = 'flex';
  });

  // Keyboard shortcut: Escape closes modals/pickers
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeEmojiPicker();
      modalOverlay.style.display = 'none';
    }
  });
}

/* ── Periodic message simulation ─────────────── */
function startBackgroundActivity() {
  // Randomly send a new message to non-active contacts
  setInterval(() => {
    const inactiveContacts = state.contacts.filter(c => c.id !== state.activeContactId);
    if (inactiveContacts.length === 0) return;
    if (Math.random() > 0.35) return; // ~35% chance each interval

    const contact = inactiveContacts[Math.floor(Math.random() * inactiveContacts.length)];
    const msg = {
      id: Date.now(),
      from: contact.isGroup ? contact.name.split(' ')[0] : 'them',
      text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
      time: nowTime(),
    };
    contact.messages.push(msg);
    contact.unread++;
    contact.preview = msg.text;
    contact.time = 'now';
    updateUnreadBadge();
    renderContactList();
    playSound('receive');
    showNotificationBadge(contact.name);
    saveStorage();
  }, 18000);
}

/* ── Boot ─────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  init();
  startBackgroundActivity();

  // Auto-open first contact on desktop
  if (window.innerWidth > 700) {
    setTimeout(() => openChat(state.contacts[0].id), 300);
  }
});
