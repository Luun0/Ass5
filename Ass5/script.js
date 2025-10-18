(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  forms.forEach(form => {
    form.addEventListener('submit', event => {
      const password = form.querySelector('#password');
      const confirm = form.querySelector('#confirmPassword');
      if (password && confirm && password.value !== confirm.value) {
        confirm.setCustomValidity('Passwords do not match');
      } else if (confirm) {
        confirm.setCustomValidity('');
      }

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();