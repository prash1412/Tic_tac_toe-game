let boxex = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newGamebutton = document.querySelector("#new")
let msgC = document.querySelector(".msgC")
let msg = document.querySelector("#msg")
let turnO = true;
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
]

const resetGame = () => {
    turnO = true
    enableBoxes();
    msgC.classList.add("hide")
}

boxex.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked")

        if (turnO) {
            box.innerText = "X";
            turnO = false;
        }
        else {
            box.innerText = "O";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();

    })
})



const disableBoxes = () => {
    for (let box of boxex) {

        box.disabled = true
    }
}
const enableBoxes = () => {
    for (let box of boxex) {

        box.disabled= false
        box.innerText = ""
    }
}
const showWinner = (winner) => {
    msg.innerText = `Congrats, winner is ${winner}`;
    msgC.classList.remove("hide")
    disableBoxes();
}
const checkWinner = () => {

    for (let pattern of winPatterns) {


        let posn1 = boxex[pattern[0]].innerText;
        let posn2 = boxex[pattern[1]].innerText;
        let posn3 = boxex[pattern[2]].innerText;

        if (posn1 != "" && posn2 != "" && posn3 != "") {
            if (posn1 == posn2 && posn2 == posn3) {
                console.log("Winner", posn1)
                showWinner(posn1)

            }

        }
    }
}

newGamebutton.addEventListener("click", resetGame)
reset.addEventListener("click", resetGame)