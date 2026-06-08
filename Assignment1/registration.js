function validateRegistration(event) {
  event.preventDefault();

  const usernameInput = document.getElementById('usernamereg');
  const passwordInput = document.getElementById('passwordreg');
  const reenterInput = document.getElementById('reenter');
  const errorDiv = document.getElementById('error');

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  const reenter = reenterInput.value.trim();

  function showError(message) {
      errorDiv.textContent = message;
  }  

  if (username.length >= 32) {
      showError('Please enter a username shorter than 32 characters.');
      usernameInput.value = '';
      return;
  }

  if (password.length >= 32 || reenter.length >= 32) {
      showError('Please enter a password shorter than 32 characters and re-enter it.');
      passwordInput.value = '';
      reenterInput.value = '';
      return;
  }

  if (password !== reenter) {
      showError('The passwords do not match. Please re-enter them.');
      reenterInput.value = '';
      return;
  }

  window.location.href = 'home.html';
}

document.querySelector('form').addEventListener('submit', validateRegistration);