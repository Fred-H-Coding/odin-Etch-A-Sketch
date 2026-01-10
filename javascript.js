const sketchGrid = document.querySelector(".container");
const gridCreateButton = document.querySelector(".gridCreateButton");
const gridClearButton = document.querySelector(".gridClearButton");
let inputSquared = 0;
let inputValue = 0;
let inputPercentage = 0;
inputSquared = inputValue**2;

/* When function is run, it should loop inputSquared number of times. */

let newGrid = (inputSquared) => {
    sketchGrid.innerHTML = '';
    addBoxes(inputSquared);
}

function getRandomColor () {
    var letters = "0123456789ABCDEF";
    var color = "#"
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random()*16)]
    }
    return color;
}

function increaseOpacity () {
    let opacity = document.querySelectorAll(".gridBox")
    document.querySelectorAll(".gridBox")[i].style.opacity += 0.10;
}

function addBoxes (inputSquared) {
    for (let i = 0; i < inputSquared; i++) {
    const boxElement = document.createElement("div");
    boxElement.style.opacity = 0.10;
    boxElement.classList.add("gridBox");
    sketchGrid.appendChild(boxElement);
    document.querySelectorAll(".gridBox")[i].style.flexBasis = inputPercentage + "%";
    boxElement.addEventListener("mouseover", function () {
        this.style.backgroundColor = getRandomColor();
        })
    boxElement.addEventListener("mouseover", function () {
        this.style.opacity = +this.style.opacity + 0.1;
    });
    }
}

gridCreateButton.addEventListener("click", () => {
    inputValue = Number(document.querySelector(".inputNum1").value);
    inputSquared = inputValue**2;
    inputPercentage = (100/inputValue);
    newGrid(inputSquared);
});

gridClearButton.addEventListener("click", () => {
    const boxNodeList = document.querySelectorAll(".gridBox");
    boxNodeList.forEach((boxNode) => {
        boxNode.style.backgroundColor = "#ffffff";
        boxNode.style.opacity = "1";
    })
})
