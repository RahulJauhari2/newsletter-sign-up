const form = document.getElementById("form");
const userEmail = document.getElementById("user-email");
const showMsg = document.getElementById('show-msg');
const cardDetails = document.querySelector(".card-details");
const dismissBtn = document.querySelector(".Dismiss-btn");
const cardImg = document.querySelector(".card-img");


const email = document.getElementById("mail");

email.addEventListener("input", (event) => {
    if (email.validity.typeMismatch) {
        email.setCustomValidity("I am expecting an email address!");
    } else {
        email.setCustomValidity("");

    }
});

 function toggleView(isSubmitted){
    cardDetails.classList.toggle('hidden' , isSubmitted);
    cardImg.classList.toggle('hidden',isSubmitted);
    showMsg.classList.toggle('hidden' ,! isSubmitted);
 }
 
const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    userEmail.textContent = data.email;
    toggleView(true);
    
};

form.addEventListener("submit", handleSubmit);

dismissBtn.addEventListener('click', () => {
    toggleView(false)
    
    form.reset();
})