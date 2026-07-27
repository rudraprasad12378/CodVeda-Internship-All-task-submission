// =========================
// SELECT ELEMENTS
// =========================

const countDisplay = document.getElementById("count");

const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

// =========================
// INCREASE BUTTON
// =========================

increaseBtn.addEventListener("click", () => {

    count++;

    countDisplay.textContent = count;

});

// =========================
// DECREASE BUTTON
// =========================

decreaseBtn.addEventListener("click", () => {

    if(count > 0){

        count--;

        countDisplay.textContent = count;

    }

});

// =========================
// RESET BUTTON
// =========================

resetBtn.addEventListener("click", () => {

    count = 0;

    countDisplay.textContent = count;

});