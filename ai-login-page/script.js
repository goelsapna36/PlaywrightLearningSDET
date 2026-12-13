const loginForm = document.querySelector('#login-form');
const usernameInput = document.querySelector('#username');
const passwordInput = document.querySelector('#password');
const passwordToggle = document.querySelector('#password-toggle');
const formStatus = document.querySelector('#form-status');
const forgotPassword = document.querySelector('#forgot-password');
const signUpLink = document.querySelector('#signup-link');

function setError(input, message) {
  const fieldGroup = input.closest('.field-group');
  fieldGroup.classList.toggle('has-error', Boolean(message));
  fieldGroup.querySelector('.error-message').textContent = message;
}

function validateForm() {
  let isValid = true;
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username) {
    setError(usernameInput, 'Please enter your username.');
    isValid = false;
  } else if (username.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) {
    setError(usernameInput, 'Please enter a valid email address.');
    isValid = false;
  } else {
    setError(usernameInput, '');
  }

  if (!password) {
    setError(passwordInput, 'Please enter your password.');
    isValid = false;
  } else if (password.length < 8) {
    setError(passwordInput, 'Password must be at least 8 characters.');
    isValid = false;
  } else {
    setError(passwordInput, '');
  }

  return isValid;
}

passwordToggle.addEventListener('click', () => {
  const showingPassword = passwordInput.type === 'text';
  passwordInput.type = showingPassword ? 'password' : 'text';
  passwordToggle.textContent = showingPassword ? 'Show' : 'Hide';
  passwordToggle.setAttribute('aria-label', `${showingPassword ? 'Show' : 'Hide'} password`);
  passwordToggle.setAttribute('aria-pressed', String(!showingPassword));
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  if (!validateForm()) {
    formStatus.textContent = 'Please correct the highlighted fields.';
    formStatus.classList.add('error');
    return;
  }

  formStatus.textContent = 'Sign in details look good. Welcome back!';
  formStatus.classList.add('success');
});

[usernameInput, passwordInput].forEach((input) => {
  input.addEventListener('input', () => {
    if (input.value) setError(input, '');
  });
});

forgotPassword.addEventListener('click', (event) => {
  event.preventDefault();
  formStatus.textContent = 'Password reset instructions would be sent here.';
  formStatus.className = 'form-status success';
});

signUpLink.addEventListener('click', (event) => {
  event.preventDefault();
  formStatus.textContent = 'Sign up is ready to be connected.';
  formStatus.className = 'form-status success';
});
