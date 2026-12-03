const form = document.querySelector('#register-form');
const userName = document.querySelector('#username');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const confirmPassword = document.querySelector('#confirm-password');
const terms = document.querySelector('#terms');
const result = document.querySelector('#result');
const togglePassword = document.querySelector('#toggle-password');
form.noValidate = true;
function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
    document.querySelector(errorId).textContent = message;
    return false;
}
function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    input.setAttribute('aria-invalid', 'false');
    document.querySelector(errorId).textContent = '';
    return true;
}
function validateName() {
    if (userName.value.trim().length < 2) {
        return showError(userName, '#username-error', 'Enter at least 2 characters.');
    }
    return showSuccess(userName, '#username-error');
}
function validateEmail() {
    if (email.value.trim() === '') {
        return showError(email, '#email-error', 'Enter your email address.');
    }
    if (email.validity.typeMismatch) {
        return showError(email, '#email-error', 'Enter a valid email address.');
    }
    return showSuccess(email, '#email-error');
}
function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#password-error', 'Enter at least 8 characters.');
    }
    return showSuccess(password, '#password-error');
}
function validateConfirmPassword() {
    if (confirmPassword.value.trim() === '') {
        return showError(confirmPassword, '#confirm-error', 'Repeat your password.');
    }
    if (confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Passwords do not match.');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}
function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'You must agree to the terms.');
    }
    return showSuccess(terms, '#terms-error');
}
form.addEventListener('submit', function (event) {
    event.preventDefault();
    result.textContent = '';
    const nameOK = validateName();
    const emailOK = validateEmail();
    const passwordOK = validatePassword();
    const confirmPasswordOK = validateConfirmPassword();
    const termsOK = validateTerms();
    if (nameOK && emailOK && passwordOK && confirmPasswordOK && termsOK) {
        result.textContent = `Hi ${userName.value.trim()}!`;
    } else {
        form.querySelector('.invalid')?.focus();
    }
});
userName.addEventListener('input', function () {
    result.textContent = '';
    validateName();
});
email.addEventListener('input', function () {
    result.textContent = '';
    validateEmail();
});
password.addEventListener('input', function () {
    result.textContent = '';
    validatePassword();
    if (confirmPassword.value !== '') {
        validateConfirmPassword();
    }
});
confirmPassword.addEventListener('input', function () {
    result.textContent = '';
    validateConfirmPassword();
});
terms.addEventListener('change', function () {
    result.textContent = '';
    validateTerms();
});
togglePassword.setAttribute('aria-label', 'Show password');
togglePassword.addEventListener('click', function () {
    const shouldShow = password.type === 'password';
    password.type = shouldShow ? 'text' : 'password';
    togglePassword.textContent = shouldShow ? 'Hide' : 'Show';
    togglePassword.setAttribute('aria-label', shouldShow ? 'Hide password' : 'Show password');
});