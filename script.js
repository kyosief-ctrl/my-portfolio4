// DEV.140 · Week 8 · Lecture 15 · START. Type every line with the class. No copy and paste.
// After each step: save, refresh the page.

// TODO slide 8: grab the paragraph with the class "message", change its words,
//   then put the "highlight" sticker (class) on it.


// TODO slide 11: the click counter.
//   A box for the count, starting at 0.
//   Grab #count, #add, and #reset.
//   When #add is clicked: add 1, and show the new count in #count.
//   When #reset is clicked: set the count back to 0, and show it.
const button= document.querySelector("#showmore"); 
button.addEventListener('click', ()=> {
    console.log('test');
    const div= document.querySelector("#more");
    div.style.visibility="visible";
    div.style.height="100%";
}); 
const form= document.querySelector("#contact-form");
form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('Form submitted');
    const nameError= document.querySelector("#name-error");
    const emailError= document.querySelector("#email-error");
    const messageError= document.querySelector("#message-error");
    if(form.checkValidity()) {
        console.log('Form is valid');
    } else {
        console.log('Form is invalid');
        const nameInput= document.querySelector("#name");
        const emailInput= document.querySelector("#email");
        const messageInput= document.querySelector("#message");
        if(!nameInput.checkValidity()) {
            nameError.textContent = 'Please fill out the name field.';
        }
        if(!emailInput.checkValidity()) {
        emailError.textContent = 'Please fill out the email field.';

        }
        if(!messageInput.checkValidity()) {
            messageError.textContent = 'Please fill out the message field.';
        }
    }
});
const nameInput= document.querySelector("#name");
const emailInput= document.querySelector("#email");
const messageInput= document.querySelector("#message");

nameInput.addEventListener("input", function() {
    nameError.textContent = "";
});
emailInput.addEventListener("input", function() {
    emailError.textContent = "";
});
messageInput.addEventListener("input", function() {
    messageError.textContent = "";
});
document.querySelector("#name").addEventListener("input", function() {
    document.querySelector("#nameError").textContent = "";
});
document.querySelector("#email").addEventListener("input", function() {
    document.querySelector("#emailError").textContent = "";
});
document.querySelector("#message").addEventListener("input", function() {
    document.querySelector("#messageError").textContent = "";
});