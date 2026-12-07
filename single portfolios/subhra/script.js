let form = document.querySelector("#contactForm");

form.addEventListener("submit", function (event) {
    // Stops the page from reloading
    event.preventDefault();

    let name = document.querySelector("#name").value;

    form.textContent = "Thanks, " + name + "! I will reply soon.";
});