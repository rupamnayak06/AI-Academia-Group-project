let form = document.querySelector("#cont_form");
let thankYouBox = document.querySelector("#thank_you");
let thankYouMsg = document.querySelector("#thank_you_msg");
let sendAnotherBtn = document.querySelector("#send_another");

form.addEventListener("submit", function(event){
    event.preventDefault();
    let name = document.querySelector("#name").value.trim();
    thankYouMsg.textContent = `Thank you, ${name}! I will reply soon.`;
    form.hidden = true;
    thankYouBox.hidden = false;
});

sendAnotherBtn.addEventListener("click", function(){
    form.reset();
    thankYouBox.hidden = true;
    form.hidden = false;
    document.querySelector("#name").focus();
});