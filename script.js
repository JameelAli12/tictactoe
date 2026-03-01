const player = document.getElementById("player")
const ai = document.getElementById("ai")
const round = document.getElementById('round')
const result = document.getElementById("result")
const boxes = document.querySelectorAll(".box")
const resetBtn = document.getElementById("reset")

let turn = false;
let board = ['','','','','','','','','']
const winCombs = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]
function playGame(e) {
    if(e.target.textContent !== '') return;
    if(turn) {
        e.target.textContent = 'X'
    }
    else {
        e.target.textContent = 'O'
    }
    turn = !turn;
}

boxes.forEach(box => box.addEventListener("click",playGame));

