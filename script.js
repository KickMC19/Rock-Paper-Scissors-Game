let choices = document.querySelectorAll('.body img')

let winText = document.querySelector('.win')
let wins = 0

let lossText = document.querySelector('.loss')
let losses = 0

let tieText = document.querySelector('.tie')
let ties = 0

let resetButton = document.querySelector('#reset')

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        let userChoice = choice.alt.toLowerCase()
        let computerChoice = getComputerChoice()
        playRound(userChoice, computerChoice)
    })
})

resetButton.addEventListener('click', () => {
    wins = 0
    losses = 0
    ties = 0
    winText.textContent = ''
    lossText.textContent = ''
    tieText.textContent = ''
    alert('Scores have been reset!')
})

function getComputerChoice(){
    let options = ['rock', 'paper', 'scissors']
    let randomIndex = Math.floor(Math.random() * options.length)
    return options[randomIndex]
}

function playRound(userChoice, computerChoice){
    if (userChoice === computerChoice){
        ties++
        tieText.textContent = `It's a tie! (${userChoice} vs ${computerChoice}) | Total Ties: ${ties}`
    }
    else if(
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ){
        wins++
        winText.textContent = `You win! (${userChoice} beats ${computerChoice}) | Wins: ${wins}`
    }
    else{
        losses++
        lossText.textContent = `You lose! (${computerChoice} beats ${userChoice}) | Losses: ${losses}`
    }
}