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

// Find the input fields
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

// Find the error messages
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
