// Connection for js to html
const humanChoice = document.querySelector(".returnChoice");
const message = document.querySelector(".message");
const result = document.querySelector(".result");
const playerPoints = document.querySelector(".playerPoints");
const cpuPoints = document.querySelector(".cpuPoints");

const getComputerChoice = () => {
    let result = Math.random();
    if (result >= (2/3)) {
        return "rock";
    }
    else if (result >= (1/3)) {
        return "paper";
    }
    else {
        return "scissors";
    }
};



// Bigger functions

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    const isMaxScore = () => {
        if (humanScore >= 5 || computerScore >= 5) {
            return true;
        }
        else {
            return false;
        }
    } 
    
    humanChoice.addEventListener("click", (event) => {

        if (event.target.tagName === "BUTTON") {

        const playerSelection = event.target.textContent;
        playRound(playerSelection, getComputerChoice());
        playerPoints.textContent = "Your Score: " + humanScore;
        cpuPoints.textContent = "CPU Score: " + computerScore;

        // Final result checker/message
        if (humanScore < computerScore && isMaxScore()) {
        // Player loses
        result.textContent = "You lost! Play again?";
        }
        else if (humanScore > computerScore && isMaxScore()) {
        result.textContent = "Congratulations! You Won! Play again?";
        }

        }
    })
        

    function playRound(humanChoice, cpuChoice) {
    let formattedChoice = humanChoice.toLowerCase();
        // User Chooses Rock
    if (formattedChoice == "rock" && cpuChoice == "rock") {
        message.textContent = "Tie!";
    } 
    else if(formattedChoice == "rock" && cpuChoice == "paper") {
        message.textContent = "You Lost! Rock loses to Paper";
        computerScore++;
    }
    else if(formattedChoice == "rock" && cpuChoice == "scissors") {
        message.textContent = "You Won! Rock beats Scissors!";
        humanScore++;
    }   // User chooses Paper
    else if(formattedChoice == "paper" && cpuChoice == "rock") {
        message.textContent = "You Won! Paper beats Rock!";
        humanScore++;
    }
    else if(formattedChoice == "paper" && cpuChoice == "scissors") {
        message.textContent = "You Lost! Paper loses to Scissors";
        computerScore++;
    }
    else if(formattedChoice == "paper" && cpuChoice == "paper") {
        message.textContent = "Tie!";
    }   // User chooses Scissors
    else if(formattedChoice == "scissors" && cpuChoice == "scissors") {
        message.textContent = "Tie!";
    }
    else if(formattedChoice == "scissors" && cpuChoice == "paper") {
        message.textContent = "You Won! Scissors beats Paper!"; 
        humanScore++;
    }
    else if(formattedChoice == "scissors" && cpuChoice == "rock") {
        message.textContent = "You Lost! Scissors loses to Rock";
        computerScore++;
    }

}

}



// int main
playGame();


