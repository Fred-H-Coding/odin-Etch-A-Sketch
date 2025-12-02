const sketchGrid = document.querySelector(".container");
let inputSquared = (document.querySelector("input").value)^2;

/* When function is run, it should loop inputSquared number of times. */

function addBoxes () {
    for (let i = 0; i < inputSquared; i++) {
    const boxElement = document.createElement("div");
    boxElement.classList.add("gridBox");
    sketchGrid.appendChild(boxElement);
    }
}

const gridCreateButton = document.querySelector(".gridCreateButton");
gridCreateButton.addEventListener("click", () => )