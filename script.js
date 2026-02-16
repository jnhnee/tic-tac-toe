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
    Player("Player 1", "X"),
    Player("Player 2", "O")
  ];

  let currentPlayerIndex = 0;
  let gameOver = false;

  const getCurrentPlayer = () => players[currentPlayerIndex];

  const switchPlayer = () => {
    currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
  };

  const checkWin = () => {
    const board = Gameboard.getBoard();
    const mark = getCurrentPlayer().mark;

    const winningCombos = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    for (let combo of winningCombos) {
      if (
        board[combo[0]] === mark &&
        board[combo[1]] === mark &&
        board[combo[2]] === mark
      ) {
        return true;
      }
    }

    return false;
  };
  
})();