const player = document.getElementById("player")
const ai = document.getElementById("ai")
const round = document.getElementById('round')
const result = document.getElementById("result")
const boxes = document.querySelectorAll(".box")
const resetBtn = document.getElementById("reset")

let totalRounds = Number(prompt('How many rounds do you want to play'));
let rounds = 0;
let playerScore = 0;
let ComputerScore = 0;
let moves = ['','','','','','','','','']
const winCombs = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
let turn = false;
boxes.forEach(box => box.addEventListener("click", (e) => {
    if(box.textContent !== '') return;
    
    if(rounds === totalRounds) {
        alert("The game is Over!")
        moves=['','','','','','','','','']
        return;
    }
    if(turn) {
        e.target.textContent = 'X'
        moves[Number(box.dataset.index)] = e.target.textContent;
        console.log(moves)
    }
    turn = !turn;
    if(turn) {
        e.target.textContent = 'O'
        moves[Number(box.dataset.index)] = e.target.textContent;
        console.log(moves)
    }
    for(let i=0; i<winCombs.length; i++) {
        let a = moves[winCombs[i][0]]
        let b = moves[winCombs[i][1]]
        let c = moves[winCombs[i][2]]

        if(a && a === b && b === c) {
            if(a === 'X') {
                console.log('Congrats, You Won!')
                playerScore++   
                player.textContent += playerScore;
}
            
            else {
                console.log('Alas, AI won!')
                ComputerScore++
                ai.textContent += ComputerScore;
}   
            }
        }
        }
))

resetBtn.addEventListener("click", () => {
    boxes.forEach(box => {
        box.textContent = ''
        rounds = ''
        playerScore = ''
        ComputerScore = ''
        moves=['','','','','','','','','']
    })
})


