/* ============================================================
   EBOO – Shared JavaScript
   ============================================================ */

/* ── OTP auto-advance ── */
function initOTP() {
  const boxes = document.querySelectorAll('.otp-box');
  boxes.forEach((box, i) => {
    box.addEventListener('input', () => {
      if (box.value && i < boxes.length - 1) boxes[i + 1].focus();
    });
    box.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !box.value && i > 0) boxes[i - 1].focus();
    });
  });
}

/* ── Tab pill switching ── */
function initTabs() {
  document.querySelectorAll('.tab-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ── Sidebar toggle (home page) ── */
function initSidebar() {
  const overlay = document.getElementById('sidebarOverlay');
  const sidebar = document.getElementById('sidebar');
  const openBtn = document.getElementById('sidebarOpen');
  const closeBtn = document.getElementById('sidebarClose');

  function open() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (openBtn)  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (overlay)  overlay.addEventListener('click', close);
}

/* ── Bookmark toggle ── */
function initBookmarks() {
  document.querySelectorAll('.bookmark-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.classList.toggle('saved');
      btn.textContent = btn.classList.contains('saved') ? '🔖' : '🔖';
      btn.style.background = btn.classList.contains('saved') ? '#e0f4f1' : 'white';
    });
  });
}

/* ── Search live filter (search page) ── */
function initSearch() {
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if (!input || !results) return;

  const courses = [
    { title: 'Stress Management Skills', icon: '🧘', time: '30 min', level: 'Intermediate', thumb: 'thumb-pink' },
    { title: 'Time Management',          icon: '⏰', time: '30 min', level: 'Intermediate', thumb: 'thumb-orange' },
    { title: 'Focus while studying',     icon: '💻', time: '45 min', level: 'Beginner',     thumb: 'thumb-green' },
    { title: 'Calculus',                 icon: '📐', time: '30 min', level: 'Intermediate', thumb: 'thumb-blue'  },
    { title: 'Physics Fundamentals',     icon: '⚛️', time: '60 min', level: 'Advanced',     thumb: 'thumb-blue'  },
    { title: 'English Grammar',          icon: '📝', time: '20 min', level: 'Beginner',     thumb: 'thumb-pink'  },
  ];

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    results.innerHTML = '';
    if (!q) return;

    const filtered = courses.filter(c => c.title.toLowerCase().includes(q));
    if (!filtered.length) {
      results.innerHTML = '<p style="text-align:center;color:var(--muted);padding:30px 0;font-size:14px;">No results found</p>';
      return;
    }
    filtered.forEach(c => {
      results.innerHTML += `
        <div class="course-card">
          <div class="course-thumb ${c.thumb}" style="height:80px;position:relative">
            <span style="font-size:38px">${c.icon}</span>
          </div>
          <div class="course-info">
            <div class="course-title">${c.title}</div>
            <div class="course-meta">
              <span>⏱ ${c.time}</span>
              <span>📊 ${c.level}</span>
            </div>
          </div>
        </div>`;
    });
  });
}

/* ── Form validation helpers ── */
function validateEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}
function showError(inputEl, msg) {
  clearError(inputEl);
  inputEl.style.borderColor = '#e53935';
  const err = document.createElement('p');
  err.className = 'field-error';
  err.textContent = msg;
  err.style.cssText = 'color:#e53935;font-size:11px;margin-top:4px;padding-left:4px;';
  inputEl.parentNode.appendChild(err);
}
function clearError(inputEl) {
  inputEl.style.borderColor = '';
  const prev = inputEl.parentNode.querySelector('.field-error');
  if (prev) prev.remove();
}

/* ── Signup validation ── */
function initSignupForm() {
  const form = document.getElementById('signupForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('fullName');
    const email = document.getElementById('email');
    const dob   = document.getElementById('dob');
    const pwd   = document.getElementById('password');
    let ok = true;

    [name, email, dob, pwd].forEach(clearError);

    if (!name.value.trim())           { showError(name,  'Full name is required');      ok = false; }
    if (!validateEmail(email.value))  { showError(email, 'Enter a valid email');         ok = false; }
    if (!dob.value)                   { showError(dob,   'Date of birth is required');   ok = false; }
    if (pwd.value.length < 6)         { showError(pwd,   'Minimum 6 characters');        ok = false; }

    if (ok) window.location.href = 'verify.html';
  });
}

/* ── Signin validation ── */
function initSigninForm() {
  const form = document.getElementById('signinForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('email');
    const pwd   = document.getElementById('password');
    let ok = true;

    [email, pwd].forEach(clearError);
    if (!validateEmail(email.value)) { showError(email, 'Enter a valid email'); ok = false; }
    if (!pwd.value)                  { showError(pwd,   'Password is required'); ok = false; }

    if (ok) window.location.href = 'home.html';
  });
}

/* ── Verify OTP ── */
function initVerifyForm() {
  const btn = document.getElementById('verifyBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const boxes = document.querySelectorAll('.otp-box');
    const code = [...boxes].map(b => b.value).join('');
    if (code.length < 5) {
      alert('Please enter the full 5-digit OTP.');
      return;
    }
    window.location.href = 'home.html';
  });
}

/* ── Auto-init on DOMContentLoaded ── */
document.addEventListener('DOMContentLoaded', () => {
  initOTP();
  initTabs();
  initSidebar();
  initBookmarks();
  initSearch();
  initSignupForm();
  initSigninForm();
  initVerifyForm();
});
