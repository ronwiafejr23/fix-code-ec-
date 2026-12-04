const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");

// J1: Select the form, name input, email input, event dropdown,
// and message paragraph.
const interestForm = document.querySelector("#interest-form");
const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#email");
const eventSelect = document.querySelector("#event");
const message = document.querySelector("#message");

// J2: Event type corrected from "change" to "click".
detailsButton.addEventListener("click", function() {
    // J3: Toggle the details paragraph and update the button text.
    if (details.hidden) {
        details.hidden = false;
        detailsButton.textContent = "Hide event details";
    } else {
        details.hidden = true;
        detailsButton.textContent = "Show event details";
    }
});

// J4: Submit event listener for the form.
interestForm.addEventListener("submit", function(event) {
    // J5: Prevent the default form submission.
    event.preventDefault();

    // J6: Retrieve the values, trimming the name and email.
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const selectedEvent = eventSelect.value;

    // J7: Check for missing information.
    if (name === "" || email === "" || selectedEvent === "") {
        message.textContent = "Please enter your name, email, and choose an event.";
    // J8: Check for an invalid email format.
    } else if (!emailInput.validity.valid) {
        message.textContent = "Please enter a valid email address.";
    // J9: Personalized confirmation.
    } else {
        message.textContent = "Thanks, " + name + "! You expressed interest in " + selectedEvent + ".";
    }
});
