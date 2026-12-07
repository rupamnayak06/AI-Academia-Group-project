
// SKILLS DROPDOWN

function toggleSkill(skillId, iconId) {

    let skill = document.getElementById(skillId);
    let icon = document.getElementById(iconId);

    skill.classList.toggle("active");

    if (skill.classList.contains("active")) {
        icon.innerHTML = "−";
    } else {
        icon.innerHTML = "+";
    }
}


// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted successfully.");

    this.reset();

});
