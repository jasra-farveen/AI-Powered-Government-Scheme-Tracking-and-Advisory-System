// ===== DATA STORE =====
function getUsers() {
  return JSON.parse(localStorage.getItem('govscheme_users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('govscheme_users', JSON.stringify(users));
}
function setCurrentUser(user) {
  localStorage.setItem('govscheme_current', JSON.stringify(user));
}

// ===== TAB SWITCHING =====
function showLogin() {
  document.getElementById('loginForm').classList.add('active');
  document.getElementById('signupForm').classList.remove('active');
  document.getElementById('loginTab').classList.add('active');
  document.getElementById('signupTab').classList.remove('active');
}
function showSignup() {
  document.getElementById('signupForm').classList.add('active');
  document.getElementById('loginForm').classList.remove('active');
  document.getElementById('signupTab').classList.add('active');
  document.getElementById('loginTab').classList.remove('active');
}

// ===== TOGGLE PASSWORD =====
function togglePass(id, btn) {
  const input = document.getElementById(id);
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<i class="fa fa-eye-slash"></i>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<i class="fa fa-eye"></i>';
  }
}

// ===== TOAST =====
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + type + ' show';
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ===== LOGIN =====
function handleLogin() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const errEl = document.getElementById('loginError');

  if (!username || !password) {
    errEl.textContent = '⚠️ Please enter username and password.';
    errEl.style.display = 'block'; return;
  }

  // Check admin
  if (username === 'admin' && password === 'admin123') {
    setCurrentUser({ username: 'admin', name: 'Administrator', role: 'admin' });
    showToast('✅ Welcome, Admin!', 'success');
    setTimeout(() => { window.location.href = 'pages/dashboard.html'; }, 800);
    return;
  }

  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    errEl.textContent = '❌ Invalid username or password.';
    errEl.style.display = 'block'; return;
  }
  errEl.style.display = 'none';
  setCurrentUser(user);
  showToast(`✅ Welcome back, ${user.name}!`, 'success');
  setTimeout(() => { window.location.href = 'pages/dashboard.html'; }, 800);
}

// ===== SIGNUP =====
function handleSignup() {
  const fields = {
    name: document.getElementById('su_name').value.trim(),
    email: document.getElementById('su_email').value.trim(),
    dob: document.getElementById('su_dob').value,
    phone: document.getElementById('su_phone').value.trim(),
    address: document.getElementById('su_address').value.trim(),
    username: document.getElementById('su_username').value.trim(),
    password: document.getElementById('su_password').value.trim(),
    married: document.getElementById('su_married').value,
    gender: document.getElementById('su_gender').value,
    income: document.getElementById('su_income').value,
    occupation: document.getElementById('su_occupation').value,
    state: document.getElementById('su_state').value,
  };
  const terms = document.getElementById('su_terms').checked;
  const errEl = document.getElementById('signupError');
  const sucEl = document.getElementById('signupSuccess');

  for (const [k, v] of Object.entries(fields)) {
    if (!v) {
      errEl.textContent = `⚠️ Please fill in all required fields (${k}).`;
      errEl.style.display = 'block'; sucEl.style.display = 'none'; return;
    }
  }
  if (!terms) {
    errEl.textContent = '⚠️ Please accept the Terms & Privacy Policy.';
    errEl.style.display = 'block'; sucEl.style.display = 'none'; return;
  }

  const users = getUsers();
  if (users.find(u => u.username === fields.username)) {
    errEl.textContent = '❌ Username already taken. Choose another.';
    errEl.style.display = 'block'; sucEl.style.display = 'none'; return;
  }
  if (users.find(u => u.email === fields.email)) {
    errEl.textContent = '❌ Email already registered.';
    errEl.style.display = 'block'; sucEl.style.display = 'none'; return;
  }

  const age = calculateAge(fields.dob);
  const newUser = { ...fields, age, role: 'user', joinedAt: new Date().toISOString(), id: Date.now() };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);

  errEl.style.display = 'none';
  sucEl.textContent = '🎉 Account created! Redirecting...';
  sucEl.style.display = 'block';
  showToast(`🎉 Welcome, ${fields.name}!`, 'success');
  setTimeout(() => { window.location.href = 'pages/dashboard.html'; }, 1200);
}

function calculateAge(dob) {
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function guestLogin() {
  setCurrentUser({ username: 'guest', name: 'Guest User', role: 'guest' });
  showToast('👋 Entering as Guest...', 'info');
  setTimeout(() => { window.location.href = 'pages/dashboard.html'; }, 800);
}

function showAbout() { showToast('ℹ️ GovScheme — India\'s trusted scheme tracker'); }
function showContact() { showToast('📞 Contact: support@govscheme.in'); }
function showHelp() { showToast('❓ Help: Use the chatbot after login for assistance!'); }

// Keyboard submit
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const lf = document.getElementById('loginForm');
    if (lf.classList.contains('active')) handleLogin();
    else handleSignup();
  }
});