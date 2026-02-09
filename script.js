const Gameboard = (function() {
    const board = ["", "", "", "", "", "", "", "", ""];

    return {board};
})();

const Player = (name, marker) => {
    return {name, marker};
};

const player1 = Player("Player1", "X");
const player2 = Player("Player2", "O");