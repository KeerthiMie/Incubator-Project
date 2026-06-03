// ============================================================
//  IFN — INCUBATOR FORUM NETWORK  |  app.js
//  Complete frontend implementation
// ============================================================

// ---- STATE ----
const state = {
  currentUser: null,
  activePage: 'feed',
  calendarDate: new Date(),
  filterStatus: 'all',
  posts: [],
  notifications: [],
  events: []
};

// ---- SEED DATA ----
const SEED_POSTS = [
  {
    id: 'p1',
    authorId: 'u2',
    authorName: 'Priya Sharma',
    authorCollege: 'IIT Hyderabad',
    title: 'AgriSense — IoT-based Smart Irrigation for Small Farmers',
    content: 'We built low-cost soil moisture sensors that integrate with a mobile app to automate irrigation. Deployed in 3 villages in Telangana. Reduced water consumption by 38% in our pilot.',
    tags: ['AgriTech', 'IoT', 'Social Impact'],
    status: 'success',
    likes: 124,
    comments: 34,
    shares: 19,
    time: '2 days ago',
    liked: false,
    editThread: {
      content: 'UPDATE: We have now onboarded 200+ farmers across Andhra Pradesh and Telangana. Won the National AgriTech Award 2024. Seed funding of ₹40L secured from NABARD.',
      time: '1 day ago'
    }
  },
  {
    id: 'p2',
    authorId: 'u3',
    authorName: 'Rohan Mehta',
    authorCollege: 'NIT Warangal',
    title: 'QuickServe — Last-Mile Delivery for Tier-3 Cities',
    content: 'Built a hyperlocal delivery platform for small businesses in Tier-3 cities. Faced unit economics challenges. Shutting down after 8 months — sharing learnings openly.',
    tags: ['Logistics', 'D2C', 'Startup Learnings'],
    status: 'failure',
    likes: 89,
    comments: 52,
    shares: 31,
    time: '4 days ago',
    liked: false,
    editThread: null
  },
  {
    id: 'p3',
    authorId: 'u4',
    authorName: 'Ananya Reddy',
    authorCollege: 'BITS Pilani',
    title: 'EduPath — AI-powered Personalised Learning for Rural Students',
    content: 'Offline-first AI tutoring app designed for students with limited connectivity. Currently in pilot with 500 students across 12 government schools in Rajasthan.',
    tags: ['EdTech', 'AI', 'Rural India'],
    status: 'active',
    likes: 203,
    comments: 67,
    shares: 44,
    time: '1 week ago',
    liked: true,
    editThread: {
      content: 'Revised our approach based on teacher feedback — now incorporating vernacular language support for Hindi, Telugu, and Kannada dialects.',
      time: '3 days ago'
    }
  },
  {
    id: 'p4',
    authorId: 'u5',
    authorName: 'Kiran Patel',
    authorCollege: 'VJTI Mumbai',
    title: 'MediChain — Blockchain-based Medicine Authenticity Tracker',
    content: 'QR-based traceability system for pharmaceuticals. Partnered with 2 distributors in Maharashtra. Helping eliminate counterfeit drugs at the last mile.',
    tags: ['HealthTech', 'Blockchain', 'Supply Chain'],
    status: 'active',
    likes: 156,
    comments: 28,
    shares: 22,
    time: '1 week ago',
    liked: false,
    editThread: null
  },
  {
    id: 'p5',
    authorId: 'u6',
    authorName: 'Deepika Nair',
    authorCollege: 'NSIT Delhi',
    title: 'CraftBridge — B2B marketplace for artisan co-operatives',
    content: 'Connecting Indian artisan clusters directly with premium retail brands. Eliminated 4 layers of middlemen. Average artisan income increased by 2.4x in our cohort.',
    tags: ['Marketplace', 'Social Commerce', 'Artisans'],
    status: 'success',
    likes: 312,
    comments: 91,
    shares: 78,
    time: '2 weeks ago',
    liked: false,
    editThread: {
      content: 'CraftBridge is now Series A — raised ₹4.2Cr from Accel India. We are expanding to 6 new craft clusters in Odisha and Gujarat.',
      time: '5 days ago'
    }
  }
];

const SEED_EVENTS = [
  { id: 'e1', type: 'hackathon',  title: 'HackIIT Hack',         date: '2025-02-08', college: 'IIT Hyderabad', time: '9:00 AM', desc: '24-hour product hackathon open to all college students.', reg: 'Open' },
  { id: 'e2', type: 'ideathon',   title: 'StartupSpark Ideathon',date: '2025-02-12', college: 'NIT Warangal',  time: '10:00 AM', desc: 'Pitch your idea in 4 minutes. Win incubation support.',   reg: 'Closing Soon' },
  { id: 'e3', type: 'workshop',   title: 'Product Thinking 101', date: '2025-02-15', college: 'BITS Pilani',   time: '2:00 PM', desc: 'Workshop on lean product development by ex-Google PM.',   reg: 'Open' },
  { id: 'e4', type: 'pitch',      title: 'Investors\' Demo Day',  date: '2025-02-20', college: 'IIM Ahmedabad',time: '5:00 PM', desc: 'Top 10 startups demo to a panel of angel investors.',        reg: 'Invite Only' },
  { id: 'e5', type: 'workshop',   title: 'No-Code for Founders',  date: '2025-02-22', college: 'VJTI Mumbai',   time: '11:00 AM', desc: 'Build MVPs without writing code. Webflow & Glide deep-dive.', reg: 'Open' },
  { id: 'e6', type: 'hackathon',  title: 'GreenHack 2025',        date: '2025-02-25', college: 'NSIT Delhi',    time: '9:00 AM', desc: 'Build solutions for climate and sustainability challenges.', reg: 'Open' },
  { id: 'e7', type: 'ideathon',   title: 'FinTech Ideas Cup',     date: '2025-03-03', college: 'IIT Bombay',    time: '10:00 AM', desc: 'Ideathon focused on financial inclusion innovations.',      reg: 'Open' },
  { id: 'e8', type: 'workshop',   title: 'VC Pitch Masterclass',  date: '2025-03-10', college: 'IIM Bangalore', time: '3:00 PM', desc: 'Learn how to raise your seed round from top VCs.',         reg: 'Open' }
];

const SEED_NOTIFICATIONS = [
  { id: 'n1', type: 'like',    icon: '❤️', iconClass: 'red',   text: '<strong>Priya Sharma</strong> liked your post "Campus EV Charging Network"', time: '5 min ago', unread: true },
  { id: 'n2', type: 'comment', icon: '💬', iconClass: '',       text: '<strong>Rohan Mehta</strong> commented on your idea: "Have you considered the regulatory angle?"', time: '1 hr ago', unread: true },
  { id: 'n3', type: 'event',   icon: '📅', iconClass: '',       text: 'Reminder: <strong>HackIIT Hack</strong> registrations close in 2 days', time: '3 hr ago', unread: true },
  { id: 'n4', type: 'follow',  icon: '👤', iconClass: '',       text: '<strong>Ananya Reddy</strong> started following you', time: 'Yesterday', unread: false },
  { id: 'n5', type: 'success', icon: '🟢', iconClass: 'green', text: '<strong>CraftBridge</strong> marked their startup as Successful — congratulate them!', time: '2 days ago', unread: false }
];

const LEADERBOARD = [
  { rank: 1, name: 'Deepika Nair',  college: 'NSIT Delhi',    points: 3840, startups: 2 },
  { rank: 2, name: 'Ananya Reddy',  college: 'BITS Pilani',   points: 3210, startups: 1 },
  { rank: 3, name: 'Kiran Patel',   college: 'VJTI Mumbai',   points: 2890, startups: 2 },
  { rank: 4, name: 'Priya Sharma',  college: 'IIT Hyderabad', points: 2640, startups: 1 },
  { rank: 5, name: 'Rohan Mehta',   college: 'NIT Warangal',  points: 2190, startups: 1 }
];

// ---- AVATAR COLOURS ----
const AVATAR_COLORS = ['#1A4BAE','#D42B2B','#1B8C4E','#7C3AED','#D97706','#0B2D6E','#059669'];
function avatarColor(name) {
  let h = 0; for (let i = 0; i < name.length; i++) h += name.charCodeAt(i);
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

function initials(name) {
  return name.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
}

// ---- TOAST ----
function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  el.innerHTML = `<span>${icons[type] || ''}</span> ${msg}`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(() => el.style.opacity = '0', 2800);
  setTimeout(() => el.remove(), 3200);
}

// ---- SHOW SCREEN ----
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

// ---- SHOW PAGE ----
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + id);
  if (el) el.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === id);
  });
  state.activePage = id;
}

// ---- AUTH FUNCTIONS ----
function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass   = document.getElementById('login-pass').value;
  const errEl  = document.getElementById('login-error');
  errEl.textContent = '';

  if (!email || !pass) { errEl.textContent = 'Please fill in all fields.'; return; }
  if (!email.endsWith('.edu') && !email.endsWith('.ac.in') && !email.endsWith('@iit.ac.in')) {
    if (!email.includes('@') || email.split('@')[1].split('.').length < 2) {
      errEl.textContent = 'Please use a valid college email address (e.g. name@college.edu.in).';
      return;
    }
  }
  if (pass.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  state.currentUser = {
    name: email.split('@')[0].replace(/\./g,' ').replace(/\b\w/g, c => c.toUpperCase()),
    email,
    college: 'Your College',
    bio: 'Founder & Tinkerer. Building things that matter.',
    role: 'Student Entrepreneur'
  };

  document.getElementById('topbar-user-initials').textContent = initials(state.currentUser.name);
  document.getElementById('topbar-user-initials').style.background =
    `linear-gradient(135deg, ${avatarColor(state.currentUser.name)}, var(--red-core))`;

  showScreen('screen-app');
  showPage('feed');
  toast('Welcome back, ' + state.currentUser.name.split(' ')[0] + '! 👋', 'success');
}

function doSignup() {
  const name    = document.getElementById('signup-name').value.trim();
  const email   = document.getElementById('signup-email').value.trim();
  const college = document.getElementById('signup-college').value.trim();
  const pass    = document.getElementById('signup-pass').value;
  const pass2   = document.getElementById('signup-pass2').value;
  const errEl   = document.getElementById('signup-error');
  errEl.textContent = '';

  if (!name || !email || !college || !pass || !pass2) { errEl.textContent = 'Please fill in all fields.'; return; }
  if (pass !== pass2)    { errEl.textContent = 'Passwords do not match.'; return; }
  if (pass.length < 6)   { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  state.currentUser = { name, email, college, bio: 'New to IFN. Excited to build!', role: 'Student Entrepreneur' };
  document.getElementById('topbar-user-initials').textContent = initials(name);
  document.getElementById('topbar-user-initials').style.background =
    `linear-gradient(135deg, ${avatarColor(name)}, var(--red-core))`;

  showScreen('screen-app');
  showPage('feed');
  toast('Account created! Welcome to IFN, ' + name.split(' ')[0] + '! 🚀', 'success');
}

function doForgotPassword() {
  const email = document.getElementById('forgot-email').value.trim();
  const errEl = document.getElementById('forgot-error');
  const msgEl = document.getElementById('forgot-success');
  errEl.textContent = ''; msgEl.style.display = 'none';

  if (!email) { errEl.textContent = 'Please enter your email address.'; return; }
  msgEl.style.display = 'block';
  msgEl.textContent = `✅ Password reset link sent to ${email}. Check your inbox.`;
  setTimeout(() => showScreen('screen-login'), 3200);
}

function doLogout() {
  state.currentUser = null;
  showScreen('screen-login');
  toast('Logged out successfully.', 'info');
}

// ---- RENDER POSTS ----
function renderPosts() {
  const container = document.getElementById('feed-posts');
  let posts = SEED_POSTS;

  if (state.filterStatus !== 'all') {
    posts = posts.filter(p => p.status === state.filterStatus);
  }

  container.innerHTML = '';

  if (posts.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">🔍</div><h3>No posts found</h3><p>Try changing your filter.</p></div>`;
    return;
  }

  posts.forEach(post => {
    const color = avatarColor(post.authorName);
    const editHtml = post.editThread ? `
      <div class="edit-thread">
        <div class="edit-thread-label">✏️ Edit Update</div>
        <div class="edit-thread-content">${post.editThread.content}</div>
        <div class="edit-thread-time">Updated ${post.editThread.time}</div>
      </div>` : '';

    const statusLabel = { success: '✅ Successful', failure: '❌ Failed', active: '🚀 Active' };
    container.innerHTML += `
      <div class="post-card status-${post.status}" id="post-${post.id}">
        <div class="post-header">
          <div class="post-avatar" style="background:${color}">${initials(post.authorName)}</div>
          <div class="post-meta">
            <div class="post-author-name">${post.authorName}</div>
            <div class="post-author-role">${post.authorCollege}</div>
          </div>
          <span class="post-status-badge">${statusLabel[post.status]}</span>
        </div>
        <div class="post-title">${post.title}</div>
        <div class="post-excerpt">${post.content}</div>
        <div class="post-tags">
          ${post.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
        </div>
        ${editHtml}
        <div class="post-footer">
          <button class="post-action ${post.liked ? 'liked' : ''}" onclick="toggleLike('${post.id}')">
            ${post.liked ? '❤️' : '🤍'} ${post.likes}
          </button>
          <button class="post-action">💬 ${post.comments}</button>
          <button class="post-action">↗️ ${post.shares}</button>
          <span class="post-time">${post.time}</span>
        </div>
      </div>`;
  });
}

function toggleLike(postId) {
  const post = SEED_POSTS.find(p => p.id === postId);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderPosts();
}

function setFilter(status) {
  state.filterStatus = status;
  document.querySelectorAll('.filter-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.filter === status);
  });
  renderPosts();
}

// ---- RENDER CALENDAR ----
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function renderCalendar() {
  const d    = state.calendarDate;
  const year = d.getFullYear();
  const mon  = d.getMonth();

  document.getElementById('cal-month-year').textContent = `${MONTH_NAMES[mon]} ${year}`;

  const firstDay = new Date(year, mon, 1).getDay();
  const daysInMonth = new Date(year, mon + 1, 0).getDate();
  const today = new Date();

  // Events mapping
  const eventsOnDay = {};
  SEED_EVENTS.forEach(ev => {
    const evDate = new Date(ev.date);
    if (evDate.getFullYear() === year && evDate.getMonth() === mon) {
      const day = evDate.getDate();
      if (!eventsOnDay[day]) eventsOnDay[day] = [];
      eventsOnDay[day].push(ev);
    }
  });

  let html = '';
  // Leading blanks
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day other-month"><span class="cal-day-num">${new Date(year, mon, 1 - (firstDay - i)).getDate()}</span></div>`;
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = today.getFullYear() === year && today.getMonth() === mon && today.getDate() === day;
    const dayEvents = eventsOnDay[day] || [];
    const eventHtml = dayEvents.slice(0, 2).map(ev =>
      `<div class="cal-event ${ev.type}" title="${ev.title}">${ev.title}</div>`
    ).join('');
    html += `<div class="cal-day ${isToday ? 'today' : ''}">
      <span class="cal-day-num">${day}</span>
      ${eventHtml}
    </div>`;
  }
  // Trailing blanks
  const total = firstDay + daysInMonth;
  const trailing = 7 - (total % 7 === 0 ? 7 : total % 7);
  for (let i = 1; i <= trailing; i++) {
    html += `<div class="cal-day other-month"><span class="cal-day-num">${i}</span></div>`;
  }

  document.getElementById('cal-days').innerHTML = html;
  renderEventList();
}

function renderEventList() {
  const container = document.getElementById('event-list');
  const typeLabels = { hackathon: '⚡ Hackathon', ideathon: '💡 Ideathon', workshop: '🛠️ Workshop', pitch: '🎤 Pitch Day' };
  container.innerHTML = SEED_EVENTS.map(ev => `
    <div class="event-card">
      <div class="event-card-top ${ev.type}">
        <span>${typeLabels[ev.type]}</span>
        <span>${ev.reg === 'Open' ? '🟢 ' : ev.reg === 'Invite Only' ? '🔒 ' : '🔴 '}${ev.reg}</span>
      </div>
      <div class="event-card-body">
        <div class="event-card-title">${ev.title}</div>
        <div class="event-card-meta">🏛️ ${ev.college}</div>
        <div class="event-card-meta mt-8">${ev.desc}</div>
      </div>
      <div class="event-card-footer">
        <span style="font-size:.78rem;color:var(--gray-500)">📅 ${ev.date} · ${ev.time}</span>
        <button class="btn btn-primary btn-sm" onclick="toast('Registered for ${ev.title}!','success')">Register</button>
      </div>
    </div>
  `).join('');
}

function calNav(dir) {
  state.calendarDate.setMonth(state.calendarDate.getMonth() + dir);
  renderCalendar();
}

// ---- RENDER NOTIFICATIONS ----
function renderNotifications() {
  const container = document.getElementById('notif-list');
  container.innerHTML = SEED_NOTIFICATIONS.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <div class="notif-icon ${n.iconClass}">${n.icon}</div>
      <div class="notif-body">
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>
  `).join('');
}

// ---- RENDER LEADERBOARD ----
function renderLeaderboard() {
  const container = document.getElementById('leaderboard-list');
  container.innerHTML = LEADERBOARD.map(u => `
    <div class="leaderboard-item rank-${u.rank}">
      <div class="rank-num">${u.rank}</div>
      <div class="post-avatar" style="background:${avatarColor(u.name)};width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:.85rem;flex-shrink:0">${initials(u.name)}</div>
      <div style="flex:1">
        <div style="font-weight:700;font-size:.9rem;color:var(--gray-900)">${u.name}</div>
        <div style="font-size:.78rem;color:var(--gray-500)">${u.college}</div>
      </div>
      <div style="text-align:right">
        <div style="font-weight:700;font-size:1rem;color:var(--blue-dark)">${u.points.toLocaleString()}</div>
        <div style="font-size:.75rem;color:var(--gray-500)">${u.startups} startup${u.startups > 1 ? 's' : ''}</div>
      </div>
    </div>
  `).join('');
}

// ---- RENDER PROFILE ----
function renderProfile() {
  const u = state.currentUser;
  if (!u) return;
  document.getElementById('profile-name-display').textContent  = u.name;
  document.getElementById('profile-email-display').textContent = u.email;
  document.getElementById('profile-college-display').textContent = u.college;
  document.getElementById('profile-avatar-initials').textContent = initials(u.name);
  document.getElementById('profile-avatar-initials').style.background =
    `linear-gradient(135deg, ${avatarColor(u.name)}, var(--blue-dark))`;

  // Show user's own posts
  const myPosts = SEED_POSTS.slice(0, 2); // mock
  const container = document.getElementById('profile-posts');
  container.innerHTML = '';
  myPosts.forEach(post => {
    const color = avatarColor(post.authorName);
    const statusLabel = { success: '✅ Successful', failure: '❌ Failed', active: '🚀 Active' };
    const editHtml = post.editThread ? `
      <div class="edit-thread">
        <div class="edit-thread-label">✏️ Edit Update</div>
        <div class="edit-thread-content">${post.editThread.content}</div>
        <div class="edit-thread-time">Updated ${post.editThread.time}</div>
      </div>` : '';
    container.innerHTML += `
      <div class="post-card status-${post.status}">
        <div class="post-title">${post.title}</div>
        <div class="post-excerpt">${post.content}</div>
        <div class="post-tags">${post.tags.map(t => `<span class="tag">#${t}</span>`).join('')}</div>
        ${editHtml}
        <div class="post-footer">
          <span class="post-status-badge">${statusLabel[post.status]}</span>
          <span class="post-time">${post.time}</span>
        </div>
      </div>`;
  });
}

// ---- CREATE POST ----
let selectedPostStatus = 'active';

function selectPostStatus(status) {
  selectedPostStatus = status;
  document.querySelectorAll('.status-option').forEach(el => {
    el.className = 'status-option';
    if (el.dataset.status === status) el.classList.add(`selected-${status}`);
  });
}

function submitPost() {
  const title   = document.getElementById('new-post-title').value.trim();
  const content = document.getElementById('new-post-content').value.trim();
  const tags    = document.getElementById('new-post-tags').value.trim();

  if (!title || !content) {
    toast('Please fill in the title and content.', 'error'); return;
  }

  const newPost = {
    id: 'p' + Date.now(),
    authorId: 'me',
    authorName: state.currentUser ? state.currentUser.name : 'You',
    authorCollege: state.currentUser ? state.currentUser.college : '',
    title,
    content,
    tags: tags ? tags.split(',').map(t => t.trim()) : [],
    status: selectedPostStatus,
    likes: 0,
    comments: 0,
    shares: 0,
    time: 'Just now',
    liked: false,
    editThread: null
  };

  SEED_POSTS.unshift(newPost);
  toast('Post published successfully! 🎉', 'success');
  document.getElementById('new-post-title').value = '';
  document.getElementById('new-post-content').value = '';
  document.getElementById('new-post-tags').value = '';
  selectPostStatus('active');
  showPage('feed');
  renderPosts();
}

// ---- EXPLORE PROFILES ----
const EXPLORE_USERS = [
  { name: 'Priya Sharma',  college: 'IIT Hyderabad', startups: 1, role: 'Founder, AgriSense' },
  { name: 'Rohan Mehta',   college: 'NIT Warangal',  startups: 2, role: 'Builder & Investor' },
  { name: 'Ananya Reddy',  college: 'BITS Pilani',   startups: 1, role: 'Founder, EduPath' },
  { name: 'Kiran Patel',   college: 'VJTI Mumbai',   startups: 2, role: 'Founder, MediChain' },
  { name: 'Deepika Nair',  college: 'NSIT Delhi',    startups: 2, role: 'Founder, CraftBridge' },
  { name: 'Arjun Bose',    college: 'IIT Delhi',     startups: 0, role: 'Student Entrepreneur' },
  { name: 'Meera Joshi',   college: 'COEP Pune',     startups: 1, role: 'Founder, CleanKart' },
  { name: 'Sanjay Kumar',  college: 'IIIT Hyd',      startups: 1, role: 'CTO & Co-Founder' }
];

function renderExplore() {
  const container = document.getElementById('explore-users');
  container.innerHTML = EXPLORE_USERS.map(u => `
    <div class="card" style="display:flex;align-items:center;gap:14px;padding:16px;margin-bottom:12px">
      <div class="post-avatar" style="background:${avatarColor(u.name)};width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:1rem">${initials(u.name)}</div>
      <div style="flex:1">
        <div style="font-weight:700;font-size:.95rem;color:var(--blue-dark)">${u.name}</div>
        <div style="font-size:.8rem;color:var(--gray-500)">${u.role}</div>
        <div style="font-size:.78rem;color:var(--gray-500)">🏛️ ${u.college} · ${u.startups} startup${u.startups !== 1 ? 's' : ''}</div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="toast('Following ${u.name}!','success')">Follow</button>
    </div>
  `).join('');
}

// ---- BUILD HTML ----
function buildApp() {
  document.getElementById('app').innerHTML = `

<!-- ===================== AUTH: LOGIN ===================== -->
<div id="screen-login" class="screen active">
  <div class="auth-wrap">
    <div class="auth-panel-left">
      <div class="auth-brand">
        <div class="logo-mark">IFN</div>
        <h1>Incubator Forum Network</h1>
        <p>Connect with student entrepreneurs, share startup journeys, discover events, and build the future together.</p>
      </div>
      <div class="auth-stats">
        <div class="stat-pill"><strong>2,400+</strong><span>Students</span></div>
        <div class="stat-pill"><strong>380+</strong><span>Startups</span></div>
        <div class="stat-pill"><strong>60+</strong><span>Colleges</span></div>
      </div>
    </div>
    <div class="auth-panel-right">
      <div class="auth-form-box">
        <h2>Welcome back 👋</h2>
        <p class="subtitle">Sign in to your IFN account</p>
        <div class="form-group">
          <label>College Email</label>
          <input type="email" id="login-email" placeholder="yourname@college.edu.in" />
          <div class="field-hint">Use your official college email address</div>
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="login-pass" placeholder="Enter your password" />
        </div>
        <div id="login-error" class="field-error"></div>
        <div style="text-align:right;margin-bottom:18px">
          <button class="form-link" onclick="showScreen('screen-forgot')">Forgot password?</button>
        </div>
        <button class="btn btn-primary btn-full" onclick="doLogin()">Sign In →</button>
        <div class="form-footer">
          Don't have an account?
          <button class="form-link" onclick="showScreen('screen-signup')">Create one</button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== AUTH: SIGNUP ===================== -->
<div id="screen-signup" class="screen">
  <div class="auth-wrap">
    <div class="auth-panel-left">
      <div class="auth-brand">
        <div class="logo-mark">IFN</div>
        <h1>Join IFN</h1>
        <p>Start your entrepreneurial journey. Share ideas, get feedback, find co-founders, and attend incubation events.</p>
      </div>
      <div class="auth-stats">
        <div class="stat-pill"><strong>2,400+</strong><span>Students</span></div>
        <div class="stat-pill"><strong>380+</strong><span>Startups</span></div>
        <div class="stat-pill"><strong>60+</strong><span>Colleges</span></div>
      </div>
    </div>
    <div class="auth-panel-right">
      <div class="auth-form-box">
        <h2>Create account 🚀</h2>
        <p class="subtitle">Join thousands of student founders</p>
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="signup-name" placeholder="Priya Sharma" />
        </div>
        <div class="form-group">
          <label>College Email</label>
          <input type="email" id="signup-email" placeholder="yourname@college.edu.in" />
          <div class="field-hint">Must be an official college/university email</div>
        </div>
        <div class="form-group">
          <label>College / University</label>
          <input type="text" id="signup-college" placeholder="IIT Hyderabad" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Password</label>
            <input type="password" id="signup-pass" placeholder="Min 6 characters" />
          </div>
          <div class="form-group">
            <label>Confirm Password</label>
            <input type="password" id="signup-pass2" placeholder="Re-enter password" />
          </div>
        </div>
        <div id="signup-error" class="field-error"></div>
        <button class="btn btn-primary btn-full" onclick="doSignup()">Create Account →</button>
        <div class="form-footer">
          Already have an account?
          <button class="form-link" onclick="showScreen('screen-login')">Sign in</button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== AUTH: FORGOT PASSWORD ===================== -->
<div id="screen-forgot" class="screen">
  <div class="auth-wrap">
    <div class="auth-panel-left">
      <div class="auth-brand">
        <div class="logo-mark">IFN</div>
        <h1>Reset Password</h1>
        <p>We'll send a secure link to your college email to reset your password.</p>
      </div>
    </div>
    <div class="auth-panel-right">
      <div class="auth-form-box">
        <button class="back-link" onclick="showScreen('screen-login')">← Back to Sign In</button>
        <h2>Forgot password? 🔒</h2>
        <p class="subtitle">Enter your college email to receive a reset link</p>
        <div class="form-group">
          <label>College Email</label>
          <input type="email" id="forgot-email" placeholder="yourname@college.edu.in" />
        </div>
        <div id="forgot-error" class="field-error"></div>
        <div id="forgot-success" style="display:none;color:var(--green-core);font-size:.9rem;padding:10px;background:var(--green-light);border-radius:8px;margin-bottom:14px"></div>
        <button class="btn btn-primary btn-full" onclick="doForgotPassword()">Send Reset Link →</button>
        <div class="form-footer">
          Remember your password?
          <button class="form-link" onclick="showScreen('screen-login')">Sign in</button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================== MAIN APP ===================== -->
<div id="screen-app" class="screen">
  <div class="app-layout">

    <!-- TOPBAR -->
    <header class="topbar">
      <div class="topbar-brand">
        <div class="topbar-logo-mark">IFN</div>
        <span>Incubator Network</span>
      </div>
      <div class="topbar-search">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="Search ideas, people, events…" />
      </div>
      <div class="topbar-right">
        <button class="topbar-btn" onclick="showPage('calendar')" title="Events"><span>📅</span></button>
        <button class="topbar-btn" onclick="showPage('notifications')" title="Notifications">
          <span>🔔</span>
          <span class="badge">3</span>
        </button>
        <div class="topbar-avatar" id="topbar-user-initials" onclick="showPage('profile')" title="My Profile">U</div>
        <button class="btn btn-danger btn-sm" onclick="doLogout()">Logout</button>
      </div>
    </header>

    <!-- SIDEBAR -->
    <nav class="sidebar">
      <div class="nav-section">
        <div class="nav-section-label">Main</div>
        <div class="nav-item active" data-page="feed" onclick="showPage('feed')"><span class="nav-icon">🏠</span> Feed</div>
        <div class="nav-item" data-page="explore" onclick="showPage('explore')"><span class="nav-icon">🔭</span> Explore</div>
        <div class="nav-item" data-page="create" onclick="showPage('create')"><span class="nav-icon">✏️</span> Post Idea</div>
        <div class="nav-item" data-page="calendar" onclick="showPage('calendar')"><span class="nav-icon">📅</span> Events</div>
      </div>
      <div class="sidebar-divider"></div>
      <div class="nav-section">
        <div class="nav-section-label">Community</div>
        <div class="nav-item" data-page="leaderboard" onclick="showPage('leaderboard')"><span class="nav-icon">🏆</span> Leaderboard</div>
        <div class="nav-item" data-page="notifications" onclick="showPage('notifications')">
          <span class="nav-icon">🔔</span> Notifications
          <span class="nav-badge">3</span>
        </div>
      </div>
      <div class="sidebar-divider"></div>
      <div class="nav-section">
        <div class="nav-section-label">Account</div>
        <div class="nav-item" data-page="profile" onclick="showPage('profile')"><span class="nav-icon">👤</span> My Profile</div>
        <div class="nav-item" data-page="settings" onclick="showPage('settings')"><span class="nav-icon">⚙️</span> Settings</div>
      </div>
    </nav>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <!-- ========== FEED ========== -->
      <div id="page-feed" class="page active">
        <div class="page-header">
          <div>
            <div class="page-title">Startup Feed</div>
            <div class="page-subtitle">Ideas, journeys, and lessons from student founders</div>
          </div>
          <button class="btn btn-primary" onclick="showPage('create')">+ Post Idea</button>
        </div>
        <div class="feed-layout">
          <div>
            <div class="feed-filters">
              <span style="font-size:.82rem;color:var(--gray-500);font-weight:600;align-self:center">Filter:</span>
              <button class="filter-chip active" data-filter="all" onclick="setFilter('all')">All Posts</button>
              <button class="filter-chip chip-green" data-filter="success" onclick="setFilter('success')">✅ Successful</button>
              <button class="filter-chip chip-red" data-filter="failure" onclick="setFilter('failure')">❌ Failed</button>
              <button class="filter-chip" data-filter="active" onclick="setFilter('active')">🚀 Active</button>
            </div>
            <div id="feed-posts"></div>
          </div>
          <div>
            <div class="widget">
              <div class="widget-title">🔥 Trending Ideas</div>
              <div class="trending-item"><div class="trending-num">1</div><div class="trending-text">AgriTech IoT Solutions</div><div class="trending-count">42 posts</div></div>
              <div class="trending-item"><div class="trending-num">2</div><div class="trending-text">EdTech for Rural India</div><div class="trending-count">38 posts</div></div>
              <div class="trending-item"><div class="trending-num">3</div><div class="trending-text">FinTech Inclusion</div><div class="trending-count">31 posts</div></div>
              <div class="trending-item"><div class="trending-num">4</div><div class="trending-text">Green Energy</div><div class="trending-count">27 posts</div></div>
              <div class="trending-item"><div class="trending-num">5</div><div class="trending-text">Health Supply Chain</div><div class="trending-count">22 posts</div></div>
            </div>
            <div class="widget">
              <div class="widget-title">📅 Upcoming Events</div>
              ${SEED_EVENTS.slice(0,3).map(ev => `
                <div class="trending-item" onclick="showPage('calendar')">
                  <div class="trending-num" style="border-radius:6px;background:var(--blue-pale);color:var(--blue-mid);font-size:.65rem;width:auto;padding:2px 6px;white-space:nowrap">${ev.date.slice(5)}</div>
                  <div style="flex:1">
                    <div style="font-size:.83rem;font-weight:600;color:var(--gray-700)">${ev.title}</div>
                    <div style="font-size:.75rem;color:var(--gray-500)">${ev.college}</div>
                  </div>
                </div>`).join('')}
              <button class="btn btn-ghost btn-sm" style="width:100%;margin-top:8px" onclick="showPage('calendar')">View all events →</button>
            </div>
            <div class="widget">
              <div class="widget-title">📊 Status Legend</div>
              <div style="display:flex;flex-direction:column;gap:8px">
                <div style="display:flex;align-items:center;gap:8px;font-size:.82rem"><span style="width:12px;height:12px;border-radius:50%;background:var(--green-core);display:inline-block"></span> <strong>Successful</strong> — Live & growing</div>
                <div style="display:flex;align-items:center;gap:8px;font-size:.82rem"><span style="width:12px;height:12px;border-radius:50%;background:var(--red-core);display:inline-block"></span> <strong>Failed</strong> — Shut down, sharing learnings</div>
                <div style="display:flex;align-items:center;gap:8px;font-size:.82rem"><span style="width:12px;height:12px;border-radius:50%;background:var(--blue-mid);display:inline-block"></span> <strong>Active</strong> — In progress</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ========== EXPLORE ========== -->
      <div id="page-explore" class="page">
        <div class="page-header">
          <div>
            <div class="page-title">Explore Founders</div>
            <div class="page-subtitle">Discover student entrepreneurs across India</div>
          </div>
        </div>
        <div style="max-width:640px" id="explore-users"></div>
      </div>

      <!-- ========== CREATE POST ========== -->
      <div id="page-create" class="page">
        <div class="page-header">
          <div>
            <div class="page-title">Share Your Idea</div>
            <div class="page-subtitle">Post your startup journey, pitch, or insight</div>
          </div>
        </div>
        <div class="create-post-wrap">
          <div class="card">
            <div class="form-group">
              <label>Idea / Startup Title *</label>
              <input type="text" id="new-post-title" placeholder="e.g. AgriSense — Smart Irrigation Platform" />
            </div>
            <div class="form-group">
              <label>Description *</label>
              <textarea id="new-post-content" rows="5" placeholder="Describe your idea, what problem it solves, and your progress so far…"></textarea>
            </div>
            <div class="form-group">
              <label>Tags (comma-separated)</label>
              <input type="text" id="new-post-tags" placeholder="AgriTech, IoT, Social Impact" />
            </div>
            <div class="form-group">
              <label>Startup Status</label>
              <div class="status-selector">
                <div class="status-option selected-active" data-status="active" onclick="selectPostStatus('active')">
                  <div class="status-option-icon">🚀</div>
                  <div class="status-option-label" style="color:var(--blue-mid)">Active</div>
                </div>
                <div class="status-option" data-status="success" onclick="selectPostStatus('success')">
                  <div class="status-option-icon">✅</div>
                  <div class="status-option-label" style="color:var(--green-core)">Successful</div>
                </div>
                <div class="status-option" data-status="failure" onclick="selectPostStatus('failure')">
                  <div class="status-option-icon">❌</div>
                  <div class="status-option-label" style="color:var(--red-core)">Failed</div>
                </div>
              </div>
              <div class="field-hint">
                ✅ Successful posts get a <span class="text-green">green</span> highlight ·
                ❌ Failed posts get a <span class="text-red">red</span> highlight ·
                🚀 Active posts get a <span class="text-blue">blue</span> highlight
              </div>
            </div>
            <div style="display:flex;gap:12px;margin-top:8px">
              <button class="btn btn-primary" onclick="submitPost()">Publish Post 🚀</button>
              <button class="btn btn-ghost" onclick="showPage('feed')">Cancel</button>
            </div>
          </div>
          <div class="card" style="background:var(--blue-pale);border-color:var(--blue-mid)">
            <div style="font-weight:700;color:var(--blue-dark);margin-bottom:8px">💡 Edit / Update Thread</div>
            <div style="font-size:.88rem;color:var(--gray-700);line-height:1.6">
              After you post, any <strong>edits you make</strong> to your post will appear as a visible sub-thread below the original content — so your community can see your journey and updates in real time. Original content is never deleted.
            </div>
          </div>
        </div>
      </div>

      <!-- ========== CALENDAR ========== -->
      <div id="page-calendar" class="page">
        <div class="page-header">
          <div>
            <div class="page-title">Events Calendar</div>
            <div class="page-subtitle">Hackathons, ideathons, workshops & pitch days near you</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="cal-event hackathon" style="padding:4px 10px;border-radius:4px">⚡ Hackathon</span>
            <span class="cal-event ideathon"  style="padding:4px 10px;border-radius:4px">💡 Ideathon</span>
            <span class="cal-event workshop"  style="padding:4px 10px;border-radius:4px">🛠️ Workshop</span>
            <span class="cal-event pitch"     style="padding:4px 10px;border-radius:4px">🎤 Pitch Day</span>
          </div>
        </div>
        <div class="calendar-grid">
          <div class="calendar-header">
            <button class="cal-nav-btn" onclick="calNav(-1)">‹</button>
            <span class="cal-month-year" id="cal-month-year"></span>
            <button class="cal-nav-btn" onclick="calNav(1)">›</button>
          </div>
          <div class="cal-weekdays">
            <div class="cal-weekday">Sun</div><div class="cal-weekday">Mon</div>
            <div class="cal-weekday">Tue</div><div class="cal-weekday">Wed</div>
            <div class="cal-weekday">Thu</div><div class="cal-weekday">Fri</div>
            <div class="cal-weekday">Sat</div>
          </div>
          <div class="cal-days" id="cal-days"></div>
        </div>
        <div style="margin-top:32px">
          <div class="page-title" style="font-size:1.3rem;margin-bottom:16px">Upcoming Events</div>
          <div class="event-list" id="event-list"></div>
        </div>
      </div>

      <!-- ========== LEADERBOARD ========== -->
      <div id="page-leaderboard" class="page">
        <div class="page-header">
          <div>
            <div class="page-title">🏆 Leaderboard</div>
            <div class="page-subtitle">Top student founders ranked by community engagement</div>
          </div>
        </div>
        <div style="max-width:600px">
          <div id="leaderboard-list"></div>
        </div>
      </div>

      <!-- ========== NOTIFICATIONS ========== -->
      <div id="page-notifications" class="page">
        <div class="page-header">
          <div>
            <div class="page-title">Notifications</div>
            <div class="page-subtitle">Stay up to date with your community</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="toast('All marked as read','info')">Mark all read</button>
        </div>
        <div class="card" style="max-width:640px">
          <div id="notif-list"></div>
        </div>
      </div>

      <!-- ========== PROFILE ========== -->
      <div id="page-profile" class="page">
        <div class="profile-hero">
          <div class="profile-avatar-big" id="profile-avatar-initials">U</div>
          <div class="profile-info">
            <div class="profile-name" id="profile-name-display">Your Name</div>
            <div class="profile-role" id="profile-email-display">email@college.edu</div>
            <div class="profile-role" id="profile-college-display">College Name</div>
            <div class="profile-stats">
              <div class="pstat"><strong>3</strong><span>Posts</span></div>
              <div class="pstat"><strong>128</strong><span>Followers</span></div>
              <div class="pstat"><strong>94</strong><span>Following</span></div>
              <div class="pstat"><strong>480</strong><span>Points</span></div>
            </div>
          </div>
          <button class="btn btn-outline" style="margin-left:auto;background:rgba(255,255,255,.12);color:white;border-color:rgba(255,255,255,.4)" onclick="showPage('settings')">✏️ Edit Profile</button>
        </div>
        <div class="profile-tabs">
          <button class="profile-tab active" onclick="switchProfileTab(this,'profile-posts-tab')">My Startups</button>
          <button class="profile-tab" onclick="switchProfileTab(this,'profile-about-tab')">About</button>
        </div>
        <div id="profile-posts-tab" style="max-width:640px">
          <div id="profile-posts"></div>
        </div>
        <div id="profile-about-tab" style="display:none;max-width:480px">
          <div class="card">
            <div style="font-weight:700;color:var(--blue-dark);margin-bottom:10px">About Me</div>
            <div style="font-size:.9rem;color:var(--gray-700);line-height:1.7">Founder & Tinkerer. Building things that matter. Passionate about deep tech, social impact, and scaling solutions for Bharat.</div>
            <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px">
              <div style="font-size:.85rem;display:flex;align-items:center;gap:8px"><span>🏛️</span> <span id="about-college">Your College</span></div>
              <div style="font-size:.85rem;display:flex;align-items:center;gap:8px"><span>✉️</span> <span id="about-email">email@college.edu</span></div>
              <div style="font-size:.85rem;display:flex;align-items:center;gap:8px"><span>🔗</span> <span style="color:var(--blue-mid)">linkedin.com/in/yourprofile</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- ========== SETTINGS ========== -->
      <div id="page-settings" class="page">
        <div class="page-header">
          <div>
            <div class="page-title">Settings</div>
            <div class="page-subtitle">Manage your account preferences</div>
          </div>
        </div>
        <div style="max-width:520px">
          <div class="card">
            <div style="font-weight:700;color:var(--blue-dark);margin-bottom:18px">Profile Information</div>
            <div class="form-group"><label>Full Name</label><input type="text" id="settings-name" placeholder="Your name" /></div>
            <div class="form-group"><label>College / University</label><input type="text" id="settings-college" placeholder="IIT Hyderabad" /></div>
            <div class="form-group"><label>Bio</label><textarea id="settings-bio" placeholder="Tell the community about yourself…"></textarea></div>
            <button class="btn btn-primary" onclick="saveSettings()">Save Changes</button>
          </div>
          <div class="card">
            <div style="font-weight:700;color:var(--blue-dark);margin-bottom:18px">Change Password</div>
            <div class="form-group"><label>Current Password</label><input type="password" placeholder="Current password" /></div>
            <div class="form-group"><label>New Password</label><input type="password" placeholder="New password" /></div>
            <div class="form-group"><label>Confirm New Password</label><input type="password" placeholder="Confirm new password" /></div>
            <button class="btn btn-primary" onclick="toast('Password updated!','success')">Update Password</button>
          </div>
          <div class="card" style="border-color:var(--red-core)">
            <div style="font-weight:700;color:var(--red-core);margin-bottom:8px">Danger Zone</div>
            <div style="font-size:.88rem;color:var(--gray-500);margin-bottom:14px">Permanently delete your account and all data.</div>
            <button class="btn btn-danger btn-sm" onclick="toast('Account deletion is disabled in demo mode.','error')">Delete Account</button>
          </div>
        </div>
      </div>

    </main>
  </div>
</div>

<!-- TOAST CONTAINER -->
<div id="toast-container"></div>
`;
}

function switchProfileTab(btn, tabId) {
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('profile-posts-tab').style.display = tabId === 'profile-posts-tab' ? 'block' : 'none';
  document.getElementById('profile-about-tab').style.display  = tabId === 'profile-about-tab'  ? 'block' : 'none';
}

function saveSettings() {
  const name    = document.getElementById('settings-name').value.trim();
  const college = document.getElementById('settings-college').value.trim();
  if (state.currentUser) {
    if (name)    state.currentUser.name    = name;
    if (college) state.currentUser.college = college;
    renderProfile();
    document.getElementById('topbar-user-initials').textContent = initials(state.currentUser.name);
  }
  toast('Profile updated!', 'success');
}

// Pre-fill settings with current user data when page shown
function prefillSettings() {
  if (!state.currentUser) return;
  document.getElementById('settings-name').value    = state.currentUser.name    || '';
  document.getElementById('settings-college').value = state.currentUser.college || '';
  document.getElementById('settings-bio').value     = state.currentUser.bio     || '';
  document.getElementById('about-college').textContent = state.currentUser.college || '';
  document.getElementById('about-email').textContent   = state.currentUser.email   || '';
}

// Override showPage to hook render calls
const _origShowPage = showPage;
function showPage(id) {
  _origShowPage(id);
  if (id === 'calendar')      renderCalendar();
  if (id === 'notifications') renderNotifications();
  if (id === 'leaderboard')   renderLeaderboard();
  if (id === 'explore')       renderExplore();
  if (id === 'profile')       { renderProfile(); prefillSettings(); }
  if (id === 'settings')      prefillSettings();
}

// ---- INIT ----
buildApp();
renderPosts();
state.calendarDate = new Date(2025, 1, 1); // Feb 2025

// Set keyboard enter-key listeners
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const active = document.querySelector('.screen.active');
  if (!active) return;
  if (active.id === 'screen-login')  doLogin();
  if (active.id === 'screen-signup') doSignup();
  if (active.id === 'screen-forgot') doForgotPassword();
});
