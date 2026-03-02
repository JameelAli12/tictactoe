const player = document.getElementById("player")
const ai = document.getElementById("ai")
const round = document.getElementById('round')
const result = document.getElementById("result")
const boxes = document.querySelectorAll(".box")
const resetBtn = document.getElementById("reset")

let moves = ['','','','','','','','','']
const winPatt = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

let prompt1 = prompt('Choose one: X or O (default is X)')
let playerChoice = prompt1 ? prompt1.toUpperCase() : 'X'
let aiChoice = playerChoice === 'X' ? 'O' : 'X'
console.log(aiChoice)

let turn = playerChoice === 'X' ? true : false;

let prompt2 = Number(prompt('How many rounds do you want to play? (default is 5)'))

let totalRounds = prompt2 ? prompt2 : 5;
let rounds = 0;
let  p1Score = 0;
let p2Score = 0;

let isResult = true;

function chooseWinner() {
    for(let i=0; i<winPatt.length; i++) {
        let a = moves[winPatt[i][0]];
        let b = moves[winPatt[i][1]];
        let c = moves[winPatt[i][2]];

        if(a && a === b &&  b === c) {
            if(a === playerChoice) {
                console.log('won')
                rounds++
                p1Score++
                result.textContent = 'You Won'
                if(isResult) {
                    boxes.forEach(box => box.removeEventListener("click",playGame))
                    setTimeout(() => {
                        moves = ['','','','','','','','','']
                        boxes.forEach(box => box.textContent = '')
                        boxes.forEach(box => box.addEventListener("click",playGame))
                        result.textContent = ''
                    }, 500);
                }
                return;
            }
            else {
                console.log('lost')
                rounds++
                p2Score++
                result.textContent = 'You Lost'
                if(isResult) {
                    boxes.forEach(box => box.removeEventListener("click",playGame))
                    setTimeout(() => {
                        moves = ['','','','','','','','','']
                        boxes.forEach(box => box.textContent = '')
                        boxes.forEach(box => box.addEventListener("click",playGame))
                        result.textContent = ''
                    }, 500);
                }
                return;
            }
        }
}
    if(!moves.includes('')) {
        console.log('drawn')
        rounds++
        result.textContent = 'Drawn'
        setTimeout(() => {
                        moves = ['','','','','','','','','']
                        boxes.forEach(box => box.textContent = '')
                        result.textContent = ''
                    }, 500);
    }
}

function updateUI() {
    round.textContent = rounds;
    player.textContent = p1Score;
    ai.textContent = p2Score;
}

function playGame() {
    if(totalRounds === rounds) return; 
    
    if(this.textContent !== '') return;
    if(turn) {
        this.textContent = playerChoice
        moves[Number(this.dataset.index)] = this.textContent;
    }
    else {
        //const index = Math.floor(Math.random() * 8) + 1;
        this.textContent = aiChoice
        moves[Number(this.dataset.index)] = this.textContent;
    }
    turn = !turn
    chooseWinner()
    updateUI()
    if(totalRounds === rounds) {
        if(p1Score > p2Score) {
            setTimeout(() => {
                result.textContent = 'Congratulations! You Won the Game'
                resetBtn.textContent = 'Restart'
            }, 2000);
    }
    else if(p1Score < p2Score) {
        setTimeout(() => {
                result.textContent = 'Alas! You Lost the Game'
                resetBtn.textContent = 'Restart'
            }, 2000);
    }
    else {
        setTimeout(() => {
                result.textContent = 'The Game is Drawn'
                resetBtn.textContent = 'Restart'
            }, 2000);
    }
    }
}

boxes.forEach(box => box.addEventListener("click", playGame))

resetBtn.addEventListener("click", () => {
    rounds = 0;
    p1Score = 0;
    p2Score = 0;
    moves = ['','','','','','','','','']
    boxes.forEach(box => box.textContent = '')
    result.textContent = ''
    resetBtn.textContent = 'Reset'
})

