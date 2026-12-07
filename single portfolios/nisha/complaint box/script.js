
const form = document.getElementById("complaintForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const category = document.getElementById("category").value;
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !category || !subject || !message) {
        alert("Please fill in all the fields!");
        return;
    }

    successMessage.textContent =
        "Thank you, " + name + "! Your complaint has been submitted successfully.";

    form.reset();

});
