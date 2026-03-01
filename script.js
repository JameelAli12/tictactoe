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

let rounds = 0;
let totalRounds = 5; //later add the user input logic
let p1Score = 0;
let p2Score = 0;

function chooseWinner() {
    for(let i=0; i<winCombs.length; i++) {
        let a = board[winCombs[i][0]];
        let b = board[winCombs[i][1]];
        let c = board[winCombs[i][2]];

        if(a && a===b && b===c) {
            
            if(a === 'X') {
                console.log('Player 1 Won')
                p1Score++
                rounds++
                return;
            }
            else {
                console.log('Player 2 Won')
                p2Score++
                rounds++
                return;
            }
        }
    }
}

function showScore() {
    if(rounds === totalRounds) {
        result.style.display = 'block'
        return;
    }
    else {
        result.style.display = 'none'
    }
    round.textContent = rounds;
    player.textContent = p1Score;
    ai.textContent = p2Score;
}

function playGame(e) {
    if(e.target.textContent !== '') return;
    if(turn) {
        e.target.textContent = 'X'
        board[this.dataset.index] = e.target.textContent
    }
    else {
        e.target.textContent = 'O'
        board[this.dataset.index] = e.target.textContent
    }
    turn = !turn;
    chooseWinner()
    showScore()
}

boxes.forEach(box => box.addEventListener("click",playGame));

resetBtn.addEventListener("click", () => {
    rounds = 0;
    p1Score = 0;
    p2Score = 0;
    round.textContent = 0;
    player.textContent = 0;
    ai.textContent = 0;
    board = ['','','','','','','','','']
    boxes.forEach(box => box.textContent = '')
})