const form = document.querySelector('#access-form');
const emailInput = document.querySelector('#email');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailValue = emailInput.value.trim();

    if (validateEmail(emailValue)) {
        window.location.href = 'redirect.html'; 
    } else {
        emailInput.classList.add('error');
        alert('Please enter a valid email address!');
    }
});

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
