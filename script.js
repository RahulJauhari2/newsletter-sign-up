const form = document.getElementById("form");
const userEmail = document.getElementById("user-email");
const showMsg = document.getElementById('show-msg');
const cardDetails = document.querySelector(".card-details");
const dismissBtn = document.querySelector(".dismiss-btn");
const cardImg = document.querySelector(".card-img");
const emailError = document.querySelector("#email-error");



const email = document.getElementById("mail");



function toggleView(isSubmitted) {
    cardDetails.classList.toggle('hidden', isSubmitted);
    cardImg.classList.toggle('hidden', isSubmitted);
    showMsg.classList.toggle('hidden', !isSubmitted);

}

const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.validity.valid) {
        email.classList.add('error');
        return emailError.textContent = 'Valid email required';
    }
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    userEmail.textContent = data.email;
    toggleView(true);

};

form.addEventListener("submit", handleSubmit);

dismissBtn.addEventListener('click', () => {
    toggleView(false)
    email.classList.remove('error');
    emailError.textContent = '';


    form.reset();
})