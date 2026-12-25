// console.log("Hello, World!")

function getComputerChoice() {
    let result = 0;
    for (let i = 1; i <= 2; i++) {
        let num = Math.round(Math.random());
        if (num == 1) {
            result = result + 1;
        }
    }

    if (result == 0) {
        return "rock";
    } else if (result == 1) {
        return "paper";
    } else if (result == 2) {
        return "scissor";
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, Paper, or Scissor");
    if (choice == "Rock") {
        return "rock";
    } else if (choice == "Paper") {
        return "paper";
    } else if (choice == "Scissor") {
        return "scissor";
    }
    return choice;
}

console.log(getComputerChoice())
console.log(getHumanChoice())

