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

})();

const Player = (name, mark) => {
  return {name, mark};
};