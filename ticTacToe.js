let tiles = document.querySelectorAll(".tiles");
let resetBtn = document.querySelector(".resetBtn");
let winnerMsg = document.querySelector(".winnerMsg");

let turnO = true;

let count = 0;

const WinPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    resetBtn.innerText = "RESET";
    for(let tile of tiles)
    {
        tile.disabled = false;
        tile.innerText = "";
        winnerMsg.classList.add("hide");
        winnerMsg.classList.remove("tileO", "tileX");
    }
}

tiles.forEach((tile) => {
    tile.addEventListener("click", () => {
        if(turnO)
        {
            tile.classList.remove("tileX");
            tile.classList.add("tileO");
            tile.innerText = "O";
            turnO = false;
        }
        else
        {
            tile.classList.remove("tileO");
            tile.classList.add("tileX");
            tile.innerText = "X";
            turnO = true;
        }
        tile.disabled = true;
        checkWinner();
    });
});

const checkWinner = () => {
    for(let pattern of WinPatterns)
    {
        if(tiles[pattern[0]].innerText != "" && tiles[pattern[1]].innerText != "" && tiles[pattern[2]].innerText != "") 
        {
            if( (tiles[pattern[0]].innerText == "X" && tiles[pattern[1]].innerText == "X" && tiles[pattern[2]].innerText == "X") || (tiles[pattern[0]].innerText == "O" && tiles[pattern[1]].innerText == "O" && tiles[pattern[2]].innerText == "O") )
            {
                console.log('winner is', tiles[pattern[0]].innerText);
                showWinner(tiles[pattern[0]].innerText);
            }
        }
    }
    count += 1;
    checkDraw(count);
}

const showWinner = (winner) => {
    winnerMsg.innerText = 'Congratulations, Winner is ' + winner;
    winnerMsg.classList.remove("hide");

    for(let tile of tiles)
    {
        tile.disabled = true;
    }

    resetBtn.innerText = "NEW GAME";
}

const checkDraw = (count) => {
    if(count === 9)
    {
        winnerMsg.innerText = "It's a Draw";
        winnerMsg.classList.remove("hide");
    }
}

resetBtn.addEventListener("click", resetGame);