// module, keeps board private
const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;
    const setMarker = (i, marker) => {
        if(board[i] === "") {
            board[i] = marker;
            return true;
        }
        return false;
    };

    const reset = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return {getBoard, setMarker, reset};
})();

// player factory
const Player = (name, marker) => {
    return {name, marker};
};