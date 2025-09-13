let userScore = 0;
let compScore = 0;
let draws = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const drawsPara = document.querySelector("#draws");

const compGame = () => {
    const options = ["rock", "paper", "scissors"];
    const rndmIdx = Math.floor(Math.random() * 3);
    return options[rndmIdx];
}

const drawGame = () => {
    draws++;
    drawsPara.innerText = draws;
    msg.innerText = "Game was draw. Play Again";
    msg.style.backgroundColor = "rgb(31, 217, 164)";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `Hurray! you win. ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "orange";
    } else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `Sorry, you lose. ${compChoice} beats ${userChoice}`;
         msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("User Choice = ", userChoice);
    const compChoice = compGame();
    console.log("Computer Choice = ", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else{
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;

        }
        else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});