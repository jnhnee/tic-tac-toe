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
  const player1 = Player("Player 1", "X");
  const player2 = Player("Player 2", "O");

  let currentPlayer = player1;
})();