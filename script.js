function getPlayersNameAndChoice() {
const p1 = prompt('Enter your Name Player1:')
const p2 = prompt('Enter your Name Player2:')

const p1Move = prompt('Choose your Move: Type X or O')
if(p1Move === 'X') {
    console.log(p1 + ', Your Move is: ' + p1Move)
    console.log(p2 + ', Your Move is: O')
}
else {
    console.log(p1 + ', Your Move is: ' + p1Move)
    console.log(p2 + ', Your Move is: X')
}
}


