const thankMessage = document.querySelector(".thanks");
const submitButton = document.querySelector(".submit");
const form = document.querySelector("#emailForm");
const email = document.querySelector("#email");
const container = document.querySelector(".container");
const dismissButton = document.querySelector(".dismiss");
const emailInput = document.getElementById("email");
const errorMessage = document.getElementById("error");

//const isShowing = false;
form.addEventListener("submit", function(e){
    e.preventDefault();
     if (!emailInput.validity.valid) {

        errorMessage.style.display = "block";
        emailInput.style.border = "1px solid red";

        return;
    }

    errorMessage.style.display = "none";
    emailInput.style.border = "";

    container.style.display = "none";

    thankMessage.classList.add("show");
    
});



dismissButton.addEventListener("click", function() {

    thankMessage.style.display = "none";

    container.style.display = "block";

});

