
const boardElement = document.getElementById("chess-board");
const statusElement = document.getElementById("game-status");

let chess = new Chess();
let selectedSquare = null;

const pieces = {
    wK: "♔", wQ: "♕", wR: "♖",
    wB: "♗", wN: "♘", wP: "♙",
    bK: "♚", bQ: "♛", bR: "♜",
    bB: "♝", bN: "♞", bP: "♟"
};

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(element => {
        element.classList.remove("active");
    });

    document.getElementById(screen).classList.add("active");

    if (screen === "play") renderBoard();
}

function renderBoard() {
    boardElement.innerHTML = "";

    const position = chess.board();
    const moves = selectedSquare
        ? chess.moves({ square: selectedSquare, verbose: true })
        : [];

    position.forEach((row, rank) => {
        row.forEach((piece, file) => {
            const square = document.createElement("div");

            const squareName =
                "abcdefgh"[file] + (8 - rank);

            square.className =
                "square " + ((rank + file) % 2 === 0 ? "light" : "dark");

            if (selectedSquare === squareName) {
                square.classList.add("selected");
            }

            if (moves.some(move => move.to === squareName)) {
                square.style.boxShadow = "inset 0 0 0 5px #f6e65b";
            }

            if (piece) {
                square.textContent =
                    pieces[piece.color + piece.type.toUpperCase()];
            }

            square.onclick = () => handleSquare(squareName);

            boardElement.appendChild(square);
        });
    });

    updateStatus();
}

function handleSquare(square) {
    if (chess.isGameOver()) return;

    const piece = chess.get(square);

    if (selectedSquare) {
        try {
            const move = chess.move({
                from: selectedSquare,
                to: square,
                promotion: "q"
            });

            if (move) {
                selectedSquare = null;
                renderBoard();
                return;
            }
        } catch (error) {}

        selectedSquare = null;
    }

    if (piece && piece.color === chess.turn()) {
        selectedSquare = square;
    }

    renderBoard();
}

function updateStatus() {
    if (chess.isCheckmate()) {
        statusElement.textContent =
            "Checkmate! " +
            (chess.turn() === "w" ? "Black" : "White") + " wins!";
    } else if (chess.isDraw()) {
        statusElement.textContent = "Draw!";
    } else {
        statusElement.textContent =
            (chess.turn() === "w" ? "White" : "Black") +
            (chess.isCheck() ? " is in check!" : " to move");
    }
}

function restartGame() {
    chess.reset();
    selectedSquare = null;
    renderBoard();
}

renderBoard();

