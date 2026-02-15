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
  
})();