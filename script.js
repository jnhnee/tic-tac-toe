const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const placeMark = (index, mark) => {
    if(board[index] === "") {
      board[index] = mark;
      return true;
    }
    return false;
  };

  const getBoard = () => board;
  const reset = () => {board = ["", "", "", "", "", "", "", "", ""];};

  return { placeMark, getBoard, reset};
})();

const Player = (name, mark) => {
  return {name, mark};
};

const GameController = (() => {
  const players = [
    { name: "Player 1", mark: "X" },
    { name: "Player 2", mark: "O" }
  ];

  let currentPlayer = 0;
  let gameOver = false;

  const playRound = (index) => {
    if (gameOver) return;

    const board = Gameboard.getBoard();
    const player = players[currentPlayer];

    if (board[index] !== "") return;

    Gameboard.placeMark(index, player.mark);

    const wins = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    for (let combo of wins) {
      if (
        board[combo[0]] === player.mark &&
        board[combo[1]] === player.mark &&
        board[combo[2]] === player.mark
      ) {
        DisplayController.setStatus(player.name + " wins!");
        gameOver = true;
        return;
      }
    }

    if (!board.includes("")) {
      DisplayController.setStatus("It's a tie!");
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === 0 ? 1 : 0;
    DisplayController.setStatus(players[currentPlayer].name + "'s turn");
  };

  const resetGame = () => {
    Gameboard.reset();
    currentPlayer = 0;
    gameOver = false;
    DisplayController.setStatus(players[currentPlayer].name + "'s turn");
  };

  return { playRound, resetGame };
})();

const DisplayController = (() => {
  const boardDiv = document.getElementById("gameboard");
  const statusDiv = document.getElementById("status");
  const restartBtn = document.getElementById("restart");

  const render = () => {
    boardDiv.innerHTML = "";
    const board = Gameboard.getBoard();

    board.forEach((cell, index) => {
      const cellDiv = document.createElement("div");
      cellDiv.classList.add("cell");
      cellDiv.textContent = cell;

      cellDiv.addEventListener("click", () => {
        GameController.playRound(index);
        render();
      });

      boardDiv.appendChild(cellDiv);
    });
  };

  const setStatus = (message) => {
    statusDiv.textContent = message;
  };

  restartBtn.addEventListener("click", () => {
    GameController.resetGame();
    render();
  });

  setStatus("Player 1's turn");
  render();

  return { setStatus };
})();
