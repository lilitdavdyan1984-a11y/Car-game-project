const car = document.getElementById('car');
const gameArea = document.getElementById('game-area');

let carX = 275;
let carY = 10;
const moveSpeed = 10; 

const gameWidth = 600;
const gameHeight = 400;
const carWidth = 50;
const carHeight = 30;

function updateCarPosition() {
    car.style.left = carX + 'px';
    car.style.bottom = carY + 'px';
}

document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'w': 
        case 'W':
            if (carY + moveSpeed < gameHeight - carHeight) {
                carY += moveSpeed;
            }
            break;
        case 's': 
        case 'S':
            if (carY - moveSpeed > 0) {
                carY -= moveSpeed;
            }
            break;
        case 'a': 
        case 'A':
            if (carX - moveSpeed > 0) {
                carX -= moveSpeed;
            }
            break;
        case 'd': 
        case 'D':
            if (carX + moveSpeed < gameWidth - carWidth) {
                carX += moveSpeed;
            }
            break;
    }
    updateCarPosition();
});

updateCarPosition();
