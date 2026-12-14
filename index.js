let spellArea = document.getElementById('spellArea');
let ingredientsList = document.getElementById('ingredientsList');
let generateButton = document.getElementById('generateButton');
let resetButton = document.getElementById('resetButton');

let countdown = 3;
let timer;

function generateSpell() {
    clearInterval(timer);

    countdown = 3;
    spellArea.textContent = countdown;

    timer = setInterval(() => {
        countdown--;

        if (countdown > 0) {
            spellArea.textContent = countdown;
        } else {
            clearInterval(timer);

            let randomIndex = Math.floor(Math.random() * ingredientsList.children.length);
            let selectedIngredient = ingredientsList.children[randomIndex];

            spellArea.textContent = selectedIngredient.textContent;

            let randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

            spellArea.style.backgroundColor = randomColor;
        }
    }, 1000);
}

function resetSpell() {
    clearInterval(timer);

    spellArea.textContent = '';
    spellArea.style.backgroundColor = '';
    countdown = 3;
}

generateButton.addEventListener('click', generateSpell);
resetButton.addEventListener('click', resetSpell);