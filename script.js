// DEV.140 · Week 8 · Lecture 15 · START. Type every line with the class. No copy and paste.
// After each step: save, refresh the page.

// TODO slide 8: grab the paragraph with the class "message", change its words,
//   then put the "highlight" sticker (class) on it.


// TODO slide 11: the click counter.
//   A box for the count, starting at 0.
//   Grab #count, #add, and #reset.
//   When #add is clicked: add 1, and show the new count in #count.
//   When #reset is clicked: set the count back to 0, and show it.

// DOM INTERACTION

const button = document.querySelector("#showmore");

button.addEventListener("click", () => {

    const div = document.querySelector("#more");

    if (div.style.visibility === "visible") {
        div.style.visibility = "hidden";
        div.style.height = "0";
    } else {
        div.style.visibility = "visible";
        div.style.height = "100%";
    }

});




const form = document.querySelector("#contact-form");


const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");


const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");




form.addEventListener("submit", (event) => {

    event.preventDefault();

    
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    
    if (form.checkValidity()) {

        console.log("Form is valid");

    } else {

        console.log("Form is invalid");

        
        if (!nameInput.checkValidity()) {
            nameError.textContent = "Please fill out the name field.";
        }

        
        if (!emailInput.checkValidity()) {
            emailError.textContent = "Please enter a valid email.";
        }

    
        if (!messageInput.checkValidity()) {
            messageError.textContent = "Please fill out the message field.";
        }
    }

});



nameInput.addEventListener("input", () => {
    nameError.textContent = "";
});

emailInput.addEventListener("input", () => {
    emailError.textContent = "";
});

messageInput.addEventListener("input", () => {
    messageError.textContent = "";
});
const form = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const messageError = document.querySelector("#message-error");

const successMessage = document.querySelector("#form-success");


form.addEventListener("submit", (event) => {

    
    event.preventDefault();

    let isValid = true;

    
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    
    if (emailInput.value.trim() === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailInput.value.includes("@") ||
               !emailInput.value.includes(".")) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    
    if (phoneInput.value.trim() === "") {
        phoneError.textContent = "Please enter your phone number.";
        isValid = false;
    } else {
        phoneError.textContent = "";
    }

    
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Please enter a message.";
        isValid = false;
    } else {
        messageError.textContent = "";
    }

    
    if (isValid) {
        successMessage.textContent = "Your form passed validation!";
        form.reset();
    } else {
        successMessage.textContent = "";
    }

});