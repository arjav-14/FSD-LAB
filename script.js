let display = document.getElementById("display");

/* Add Value */
function append(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

/* Clear */
function clearDisplay() {
    display.innerText = "0";
}

/* Calculate */
function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}