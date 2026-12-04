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
        div.style.height = "auto";
    }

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


const formStatus = document.querySelector("#form-status");




function validateField(input) {

    if (input === nameInput) {
        if (input.value.trim() === "") {
            nameError.textContent = "Please enter your name.";
            return false;
        }

        nameError.textContent = "";
    }

    
    if (input === emailInput) {
        if (input.value.trim() === "") {
            emailError.textContent = "Please enter your email.";
            return false;
        } else if (!input.validity.valid) {
            emailError.textContent = "Please enter a valid email address.";
            return false;
        }

        emailError.textContent = "";
    }

    
    if (input === phoneInput) {
        if (input.value.trim() === "") {
            phoneError.textContent = "Please enter your phone number.";
            return false;
        }

        phoneError.textContent = "";
    }

    if (input === messageInput) {
        if (input.value.trim() === "") {
            messageError.textContent = "Please enter your message.";
            return false;
        }

        messageError.textContent = "";
    }

    return true;
}


form.addEventListener("submit", (event) => {

    // Stop the page from refreshing
    event.preventDefault();

    // Check all four fields
    let isValid = true;

    if (!validateField(nameInput)) {
        isValid = false;
    }

    if (!validateField(emailInput)) {
        isValid = false;
    }

    if (!validateField(phoneInput)) {
        isValid = false;
    }

    if (!validateField(messageInput)) {
        isValid = false;
    }

    
    if (isValid) {

        formStatus.textContent = "Your form passed validation! Thank you.";

        form.reset();

    } else {

        formStatus.textContent = "Please correct the errors above.";

    }

});


nameInput.addEventListener("input", () => {
    validateField(nameInput);
});

emailInput.addEventListener("input", () => {
    validateField(emailInput);
});

phoneInput.addEventListener("input", () => {
    validateField(phoneInput);
});

messageInput.addEventListener("input", () => {
    validateField(messageInput);
});


// ===================================
// 6. BONUS: FETCH API
// ===================================

const loadButton = document.querySelector("#load-post");
const apiResult = document.querySelector("#api-result");

loadButton.addEventListener("click", () => {

    apiResult.textContent = "Loading...";

    fetch("https://jsonplaceholder.typicode.com/posts/1")

        .then(response => {

            if (!response.ok) {
                throw new Error("API request failed");
            }

            return response.json();

        })

        .then(data => {

            apiResult.textContent =
                data.title + " - " + data.body;

        })

        .catch(error => {

            apiResult.textContent =
                "Sorry, we could not load the information.";

            console.log(error);

        });

});

