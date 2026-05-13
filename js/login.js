/* ============================================
   EduTech — Login / Sign Up Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  if (Auth.isLoggedIn()) { window.location.href = 'home.html'; return; }

  // ── Tabs ──
  const tabs   = document.querySelectorAll('.auth-tab');
  const panels = document.querySelectorAll('.auth-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.target).classList.add('active');
    });
  });

  // ── Helpers ──
  function fieldError(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err   = document.getElementById(errId);
    if (!input || !err) return;
    if (msg) {
      err.textContent = msg; err.classList.add('show');
      input.classList.add('err');
    } else {
      err.classList.remove('show'); input.classList.remove('err');
    }
  }

  // ── Sign In ──
  document.getElementById('signinBtn').addEventListener('click', handleSignIn);
  document.getElementById('signinPass').addEventListener('keydown', e => { if (e.key === 'Enter') handleSignIn(); });

  function handleSignIn() {
    const name = document.getElementById('signinName').value.trim();
    const pass = document.getElementById('signinPass').value;
    let ok = true;

    if (!name) { fieldError('signinName', 'signinNameErr', 'Please enter your name'); ok = false; }
    else        { fieldError('signinName', 'signinNameErr', null); }

    if (!pass)           { fieldError('signinPass', 'signinPassErr', 'Please enter your password'); ok = false; }
    else if (pass.length < 8) { fieldError('signinPass', 'signinPassErr', 'Password must be at least 8 characters'); ok = false; }
    else                 { fieldError('signinPass', 'signinPassErr', null); }

    if (!ok) return;

    Auth.login({ name, email: '', loginTime: Date.now() });
    showToast(`Welcome back, ${name}! 🎉`, 'success');
    setTimeout(() => { window.location.href = 'home.html'; }, 800);
  }

  // ── Real-time password validation ──
  document.getElementById('signinPass').addEventListener('input', function () {
    if (this.value.length > 0 && this.value.length < 8)
      fieldError('signinPass', 'signinPassErr', `At least 8 characters (${this.value.length}/8)`);
    else if (this.value.length >= 8)
      fieldError('signinPass', 'signinPassErr', null);
  });

  // ── Sign Up ──
  document.getElementById('signupBtn').addEventListener('click', handleSignUp);

  function handleSignUp() {
    const name  = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const pass  = document.getElementById('signupPass').value;
    const conf  = document.getElementById('signupConf').value;
    let ok = true;

    if (!name)  { fieldError('signupName', 'signupNameErr', 'Please enter your name'); ok = false; }
    else        { fieldError('signupName', 'signupNameErr', null); }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email)         { fieldError('signupEmail', 'signupEmailErr', 'Please enter your email'); ok = false; }
    else if (!emailRe.test(email)) { fieldError('signupEmail', 'signupEmailErr', 'Please enter a valid email'); ok = false; }
    else                { fieldError('signupEmail', 'signupEmailErr', null); }

    if (!pass)           { fieldError('signupPass', 'signupPassErr', 'Please enter a password'); ok = false; }
    else if (pass.length < 8) { fieldError('signupPass', 'signupPassErr', 'At least 8 characters'); ok = false; }
    else                 { fieldError('signupPass', 'signupPassErr', null); }

    if (!conf)           { fieldError('signupConf', 'signupConfErr', 'Please confirm your password'); ok = false; }
    else if (conf !== pass) { fieldError('signupConf', 'signupConfErr', 'Passwords do not match'); ok = false; }
    else                 { fieldError('signupConf', 'signupConfErr', null); }

    if (!ok) return;

    Auth.login({ name, email, loginTime: Date.now() });
    showToast(`Welcome to EduTech, ${name}! 🚀`, 'success');
    setTimeout(() => { window.location.href = 'home.html'; }, 800);
  }
});
