// ===== SIGNUP PAGE =====

// ===== Eye toggles =====
const signupEye = document.getElementById('signupEye');
const signupPassword = document.getElementById('signupPassword');
const confirmEye = document.getElementById('confirmEye');
const signupConfirmPwd = document.getElementById('signupConfirmPwd');

if (signupEye && signupPassword) {
  signupEye.addEventListener('click', () => {
    if (signupPassword.type === 'password') {
      signupPassword.type = 'text';
      signupEye.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
      signupPassword.type = 'password';
      signupEye.classList.replace('fa-eye-slash', 'fa-eye');
    }
  });
}

if (confirmEye && signupConfirmPwd) {
  confirmEye.addEventListener('click', () => {
    if (signupConfirmPwd.type === 'password') {
      signupConfirmPwd.type = 'text';
      confirmEye.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
      signupConfirmPwd.type = 'password';
      confirmEye.classList.replace('fa-eye-slash', 'fa-eye');
    }
  });
}

// ===== Name validation (only alphabets) =====
const signupName = document.getElementById('signupName');
const nameError = document.getElementById('nameError');

if (signupName) {
  signupName.addEventListener('input', () => {
    const namePattern = /^[A-Za-z\s]*$/;
    if (signupName.value && !namePattern.test(signupName.value)) {
      signupName.classList.add('error');
      nameError.style.display = 'block';
    } else {
      signupName.classList.remove('error');
      nameError.style.display = 'none';
    }
  });
}

// ===== Email validation (Gmail only) =====
const signupEmail = document.getElementById('signupEmail');
const signupEmailError = document.getElementById('signupEmailError');

if (signupEmail) {
  signupEmail.addEventListener('input', () => {
    const gmailPattern = /^[a-z0-9._%+-]+@gmail\.com$/;
    if (signupEmail.value && !gmailPattern.test(signupEmail.value)) {
      signupEmail.classList.add('error');
      signupEmailError.style.display = 'block';
    } else {
      signupEmail.classList.remove('error');
      signupEmailError.style.display = 'none';
    }
  });
}

// ===== Strong password alert with strength meter =====
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

function checkPasswordStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength += 25;
  if (password.length >= 12) strength += 15;
  if (/[a-z]/.test(password)) strength += 15;
  if (/[A-Z]/.test(password)) strength += 15;
  if (/[0-9]/.test(password)) strength += 15;
  if (/[^a-zA-Z0-9]/.test(password)) strength += 15;

  return Math.min(strength, 100);
}

function updateStrengthMeter(password) {
  const strength = checkPasswordStrength(password);
  strengthBar.style.width = strength + '%';

  if (password.length === 0) {
    strengthBar.style.background = '';
    strengthText.textContent = 'Enter a password';
    strengthText.style.color = 'var(--text-light)';
  } else if (strength < 30) {
    strengthBar.style.background = '#ef4444';
    strengthText.textContent = 'Weak password';
    strengthText.style.color = '#ef4444';
  } else if (strength < 60) {
    strengthBar.style.background = '#f59e0b';
    strengthText.textContent = 'Moderate password';
    strengthText.style.color = '#f59e0b';
  } else if (strength < 80) {
    strengthBar.style.background = '#14b8a6';
    strengthText.textContent = 'Strong password';
    strengthText.style.color = '#14b8a6';
  } else {
    strengthBar.style.background = '#059669';
    strengthText.textContent = 'Very Strong password';
    strengthText.style.color = '#059669';
  }
}

if (signupPassword) {
  signupPassword.addEventListener('input', () => {
    updateStrengthMeter(signupPassword.value);
    // Confirm password match check
    if (signupConfirmPwd && signupConfirmPwd.value) {
      checkPasswordMatch();
    }
  });
}

// ===== Confirm password match =====
const confirmError = document.getElementById('confirmError');

function checkPasswordMatch() {
  if (!signupConfirmPwd || !signupPassword) return;
  if (signupConfirmPwd.value && signupConfirmPwd.value !== signupPassword.value) {
    signupConfirmPwd.classList.add('error');
    confirmError.style.display = 'block';
  } else {
    signupConfirmPwd.classList.remove('error');
    confirmError.style.display = 'none';
  }
}

if (signupConfirmPwd) {
  signupConfirmPwd.addEventListener('input', checkPasswordMatch);
}

// ===== Form submission =====
const signupForm = document.getElementById('signupForm');
const agreeTerms = document.getElementById('agreeTerms');
const signupRole = document.getElementById('signupRole');

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;
    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const role = signupRole.value;
    const password = signupPassword.value;
    const confirmPwd = signupConfirmPwd.value;

    const namePattern = /^[A-Za-z\s]+$/;
    const gmailPattern = /^[a-z0-9._%+-]+@gmail\.com$/;

    // Validate name
    if (!name || !namePattern.test(name)) {
      signupName.classList.add('error');
      nameError.style.display = 'block';
      valid = false;
    } else {
      signupName.classList.remove('error');
      nameError.style.display = 'none';
    }

    // Validate email
    if (!email || !gmailPattern.test(email)) {
      signupEmail.classList.add('error');
      signupEmailError.style.display = 'block';
      valid = false;
    } else {
      signupEmail.classList.remove('error');
      signupEmailError.style.display = 'none';
    }

    // Validate role
    if (!role) {
      signupRole.classList.add('error');
      valid = false;
    } else {
      signupRole.classList.remove('error');
    }

    // Validate password strength
    if (!password || password.length < 8) {
      signupPassword.classList.add('error');
      valid = false;
    } else {
      signupPassword.classList.remove('error');
    }

    // Validate confirm password
    if (!confirmPwd || confirmPwd !== password) {
      signupConfirmPwd.classList.add('error');
      confirmError.style.display = 'block';
      valid = false;
    } else {
      signupConfirmPwd.classList.remove('error');
      confirmError.style.display = 'none';
    }

    // Validate terms
    if (!agreeTerms.checked) {
      alert('Please agree to the Privacy Policy and Terms & Conditions.');
      valid = false;
    }

    if (valid) {
      window.location.href = '404.html';
    }
  });
}
