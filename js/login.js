// ===== LOGIN PAGE =====

// Eye toggle for password
const loginEye = document.getElementById('loginEye');
const loginPassword = document.getElementById('loginPassword');

if (loginEye && loginPassword) {
  loginEye.addEventListener('click', () => {
    if (loginPassword.type === 'password') {
      loginPassword.type = 'text';
      loginEye.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
      loginPassword.type = 'password';
      loginEye.classList.replace('fa-eye-slash', 'fa-eye');
    }
  });
}

// Form validation and submission
const loginForm = document.getElementById('loginForm');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const loginEmail = document.getElementById('loginEmail');

// Real-time validation for email (Gmail only)
if (loginEmail) {
  loginEmail.addEventListener('input', () => {
    const email = loginEmail.value;
    const gmailPattern = /^[a-z0-9._%+-]+@gmail\.com$/;
    if (email && !gmailPattern.test(email)) {
      loginEmail.classList.add('error');
      emailError.style.display = 'block';
    } else {
      loginEmail.classList.remove('error');
      emailError.style.display = 'none';
    }
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginEmail.value.trim();
    const gmailPattern = /^[a-z0-9._%+-]+@gmail\.com$/;

    if (!email || !gmailPattern.test(email)) {
      loginEmail.classList.add('error');
      emailError.style.display = 'block';
      return;
    }

    loginEmail.classList.remove('error');
    emailError.style.display = 'none';
    const role = document.getElementById('loginRole').value;
    localStorage.setItem('stacklyCurrentUser', JSON.stringify({ email, role }));
    window.location.href = role === 'Admin' ? 'admin-dashboard.html' : 'dashboard.html';
  });
}
