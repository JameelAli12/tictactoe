const player = document.getElementById("player")
const ai = document.getElementById("ai")
const round = document.getElementById('round')
const result = document.getElementById("result")
const boxes = document.querySelectorAll(".box")
const resetBtn = document.getElementById("reset")

let playerChoice = prompt("Choose one: X or O").toUpperCase()
while(playerChoice !== 'X' && playerChoice !== 'O') {
    playerChoice = prompt('Please choose one of these: X or O').toUpperCase()
}
let turn = playerChoice === 'X' ? true : false;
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
let gameActive = true;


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
                setTimeout(() => {      
                    board = ['','','','','','','','','']
                    boxes.forEach(box => {
                        box.textContent = ''
                        box.removeEventListener("click",playGame)
                })
                    
                }, 1000);
                result.textContent = 'YOU WON'
                return;
            }
            else if(a==='O'){
                console.log('Player 2 Won')
                p2Score++
                rounds++         
                setTimeout(() => {      
                    board = ['','','','','','','','','']
                    boxes.forEach(box => {
                        box.textContent = ''
                        box.removeEventListener("click",playGame)
                })
                    
                }, 1000);
                result.textContent = 'YOU LOST'
                return;
            }
        }
    }
    if(!board.includes('')) {
            setTimeout(() => {      
                    board = ['','','','','','','','','']
                    boxes.forEach(box => {
                        box.textContent = ''
                        box.removeEventListener("click",playGame)
                })
                    
                }, 1000);
            result.textContent = 'DRAWN'
            return;
        }
}

function showScore() {
    round.textContent = rounds;
    player.textContent = p1Score;
    ai.textContent = p2Score;
}

function playGame() {
    if(rounds === totalRounds) return;
    if(this.textContent !== '') return;
    if(turn) {
        this.textContent = 'X'
        board[Number(this.dataset.index)] = this.textContent
    }
    else {
        this.textContent = 'O'
        board[Number(this.dataset.index)] = this.textContent
    }
    turn = !turn;
    chooseWinner()
    showScore()
    if(p1Score > p2Score) {
        result.textContent = 'Congrats, You have won the game!'
    }
    else if(p1Score < p2Score) {
        result.textContent = 'Alas, You have lost the game!'
    }
    else {
        result.textContent = "The match is drawn."
    }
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
    result.textContent = ''
})