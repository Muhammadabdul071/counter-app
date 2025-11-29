const count = document.getElementById('count');
const decrease = document.getElementById('decrease');
const reset = document.getElementById('reset');
const increase = document.getElementById('increase');

let counter = 0;

function updateUI() {
    count.textContent = counter;

    if (counter > 0) count.style.color = "blue";
    else if (counter < 0) count.style.color = "red";
    else count.style.color = "white";
}

decrease.addEventListener('click', () => {
    counter--;
    updateUI();
});

reset.addEventListener('click', () => {
    counter = 0;
    updateUI();
});

increase.addEventListener('click', () => {
    counter++;
    updateUI();
});
updateUI();

