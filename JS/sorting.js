// New Minimalist Theme Action Colors
const SELECTED = "#58a6ff";     // Vibrant Blue (matches sliders)
const SORTED = "#3fb950";       // Vibrant Green (from screenshot)
const COMPARE = "#facc15";      // Vibrant Yellow (for contrast)
const UNSORTED = "#8b949e";     // Muted Grey (matches default bars)

// Special colors for complex sorts
const TEMPSORTED = "#a371f7";   // Purple
const LEFT = "#facc15";         // Yellow
const RIGHT = "#58a6ff";        // Blue

// The rest of your sorting.js file remains the same...
let arrsize = document.querySelector("#size");

arrsize.addEventListener("input", function () {
    generateBars(parseInt(arrsize.value))
});
generateBars();

let time = 35;
let sortspeed = document.querySelector('#speed');
sortspeed.addEventListener("input", function () {
    time = 105 - parseInt(sortspeed.value);
});

function generateBars(barno = 50) {
    document.getElementById("bar").innerHTML = "";
    let bars = [];
    for (let i = 0; i < barno; i++) {
        bars.push(Math.floor(Math.random() * 300) + 1);
    }

    const divs = document.querySelector("#bar");

    for (let x = 0; x < barno; x++) {
        const temp = document.createElement("div");
        temp.classList.add("sort");
        temp.classList.add("baritem");
        temp.style.height = bars[x] + "px";
        divs.append(temp);
    }
}

document.getElementById("newarr").addEventListener("click", function () {
    generateBars(arrsize.value);
    enableSortingBtn();
    enableSizeSlider();
});

function swap(element1, element2) {
    let temp = element1.style.height;
    element1.style.height = element2.style.height;
    element2.style.height = temp;
}

function delay(millisec) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("")
        }, millisec);
    })
}

size.onchange = function () {
    arraysize.innerHTML = size.value;
}
speed.onchange = function () {
    speedvalue.innerHTML = speed.value;
}

function disableSortingBtn() {
    document.querySelector("#bubble").disabled = true;
    document.querySelector("#selection").disabled = true;
    document.querySelector("#insertion").disabled = true;
    document.querySelector("#quick").disabled = true;
    document.querySelector("#merge").disabled = true;
    document.querySelector("#heap").disabled = true;
}

function enableSortingBtn() {
    document.querySelector("#bubble").disabled = false;
    document.querySelector("#selection").disabled = false;
    document.querySelector("#insertion").disabled = false;
    document.querySelector("#quick").disabled = false;
    document.querySelector("#merge").disabled = false;
    document.querySelector("#heap").disabled = false;
}

function disableSizeSlider() {
    document.getElementById("size").disabled = true;
}

function enableSizeSlider() {
    document.getElementById("size").disabled = false;
}