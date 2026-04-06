let inputEl = document.querySelector("input");
let buttons = document.querySelectorAll(".buttonsContainer button");
let card = document.querySelector(".card");
let moonIcon = document.querySelector("i");

let string = "";

function calculate() {
    try {
        inputEl.value = eval(string);

    } catch (e) {
        inputEl.value = "Error";
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", (event) => {

        if (event.target.innerHTML === "=") {
            calculate();

        } else if (event.target.innerHTML === "c") {
            inputEl.value = string = "";

        } else if (event.target.innerHTML === "x") {

            inputEl.value = string = string.slice(0, -1);

        } else {
            inputEl.value = string += event.target.innerHTML;
        }
    });
})



moonIcon.addEventListener("click", (event) => {
    card.classList.toggle("addBgColor");
    moonIcon.classList.toggle("moonColor");

    buttons.forEach((button) => {
        button.classList.toggle("buttonsColor");
        if (button.classList.contains("style")) {
            button.classList.toggle("buttonStyles");
        }
    });
    document.querySelector("h1").classList.toggle("heading");
    inputEl.classList.toggle("heading")

})