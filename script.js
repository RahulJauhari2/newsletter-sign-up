const form = document.getElementById("form");
const userEmail = document.getElementById("user-email");
const showMsg = document.getElementById('show-msg');
const cardDetails = document.querySelector(".card-details");
const dismissBtn = document.querySelector(".Dismiss-btn");


const email = document.getElementById("mail");

email.addEventListener("input", (event) => {
    if (email.validity.typeMismatch) {
        email.setCustomValidity("I am expecting an email address!");
    } else {
        email.setCustomValidity("");

    }
});


const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    console.log(data);
    userEmail.textContent = data.email;
    showMsg.classList.remove('hidden');
    cardDetails.classList.add('hidden');
};

form.addEventListener("submit", handleSubmit);

dismissBtn.addEventListener('click', () => {
    showMsg.classList.add('hidden');
    cardDetails.classList.remove('hidden');
    
    form.reset();
})