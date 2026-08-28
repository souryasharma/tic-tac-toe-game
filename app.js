let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let msg = document.getElementById("msg");
let container = document.querySelector(".msg-container");
let turno = true;

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");

        if (turno === true) {
            box.innerText = "X";
            turno = false;
        } else {
            box.innerText = "O";
            turno = true;
        }

        box.disabled = true;
        checkwinner();
    });
});

const resetgame = () => {
    turno = true;
    enableBoxes();
    container.classList.add("hide");
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false; 
        box.innerText = "";
    }
};

const disablebox = () => {
    for (let box of boxes) {
        box.disabled = true; 
    }
};

const showwinner = (winner) => {
    msg.innerText = `congratulations, winner is ${winner}`;
    container.classList.remove("hide");
    disablebox();
};

const checkwinner = () => {
    for (let pattern of winpatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        
        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("winner", pos1Val);
                showwinner(pos1Val);
            }
        }
    }
};


resetbtn.addEventListener('click', resetgame);