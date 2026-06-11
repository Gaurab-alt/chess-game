
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("return-btn").addEventListener("click", function () {
        window.location.href = "index.html";
    });

});
// mainPage
let board = [];
let currentSeleted = null;
let selectedI;
let selectedJ;
let selected = null;
let count = 1;
let selectedPiece;
let sound = new Audio("sound/move_self.mp3");

let leftRookWhiteCount = 0;
let rightRookWhiteCount = 0;
let leftRookGreenCount = 0;
let rightRookGreenCount = 0;

let greenKingCount = 0;
let whiteKingCount = 0;

// this function addElement() adds the chess suuare initially and adds up alternate color square and also adds the pieces in its initial position


function addElement(i, j) {
  let newDiv = document.createElement("div");
  newDiv.id = "chess-squares";
  let styleDiv = document.createTextNode(``);

  newDiv.style.gridColumn = String(j + 2);
  newDiv.style.gridRow = String(i + 2);

  if (!board[i]) board[i] = [];
  board[i][j] = newDiv;

  if ((i + j) % 2 != 0) {
    newDiv.style.backgroundColor = "#4e7837";
  }

  newDiv.appendChild(styleDiv);
  const mainDiv = document
    .getElementById("main-chess-container")
    .appendChild(newDiv);

  if (i === 1) {
    const pawnGreen = new Image();
    pawnGreen.src = "green pieces/green_pawn.png";
    newDiv.appendChild(pawnGreen);
    pawnGreen.id = "green-pawn";
    pawnGreen.className = "green";
    pawnGreen.draggable = true;
  }

  if (i === 6) {
    const pawnWhite = new Image();
    pawnWhite.src = "white pieces/pawn_white.png";
    newDiv.appendChild(pawnWhite);
    pawnWhite.id = "white-pawn";
    pawnWhite.draggable = true;
    pawnWhite.className = "white";
  }

  if ((i === 0 && j === 0) || (i === 0 && j === 7)) {
    const rookGreen = new Image();
    rookGreen.src = "green pieces/rook_green.png";
    newDiv.appendChild(rookGreen);
    rookGreen.id = "green-rook";
    rookGreen.draggable = true;
    rookGreen.className = "green";
  }

  if ((i === 0 && j === 1) || (i === 0 && j === 6)) {
    const greenKnight = new Image();
    greenKnight.src = "green pieces/knight_green.png";
    newDiv.appendChild(greenKnight);
    greenKnight.id = "green-knight";
    greenKnight.draggable = true;
    greenKnight.className = "green";
  }

  if ((i === 0 && j === 2) || (i === 0 && j === 5)) {
    const greenBishop = new Image();
    greenBishop.src = "green pieces/bishop_green.png";
    newDiv.appendChild(greenBishop);
    greenBishop.id = "green-bishop";
    greenBishop.draggable = true;
    greenBishop.className = "green";
  }

  if (i === 0 && j === 3) {
    const greenQueen = new Image();
    greenQueen.src = "green pieces/queen_green.png";
    newDiv.appendChild(greenQueen);
    greenQueen.id = "green-queen";
    greenQueen.draggable = true;
    greenQueen.className = "green";
  }

  if (i === 0 && j === 4) {
    const greenKing = new Image();
    greenKing.src = "green pieces/king_green.png";
    newDiv.appendChild(greenKing);
    greenKing.id = "green-king";
    greenKing.draggable = true;
    greenKing.className = "green";
  }

  if ((i === 7 && j === 0) || (i === 7 && j === 7)) {
    const rookWhite = new Image();
    rookWhite.src = "white pieces/rook_white.png";
    newDiv.appendChild(rookWhite);
    rookWhite.id = "white-rook";
    rookWhite.draggable = true;
    rookWhite.className = "white";
  }

  if ((i === 7 && j === 1) || (i === 7 && j === 6)) {
    const whiteKnight = new Image();
    whiteKnight.src = "white pieces/knight_white.png";
    newDiv.appendChild(whiteKnight);
    whiteKnight.id = "white-knight";
    whiteKnight.draggable = true;
    whiteKnight.className = "white";
  }

  if ((i === 7 && j === 2) || (i === 7 && j === 5)) {
    const whiteBishop = new Image();
    whiteBishop.src = "white pieces/bishop_white.png";
    newDiv.appendChild(whiteBishop);
    whiteBishop.id = "white-bishop";
    whiteBishop.draggable = true;
    whiteBishop.className = "white";
  }

  if (i === 7 && j === 3) {
    const whiteQueen = new Image();
    whiteQueen.src = "white pieces/queen_white.png";
    newDiv.appendChild(whiteQueen);
    whiteQueen.id = "white-queen";
    whiteQueen.draggable = true;
    whiteQueen.className = "white";
  }

  if (i === 7 && j === 4) {
    const whiteKing = new Image();
    whiteKing.src = "white pieces/king_white.png";
    newDiv.appendChild(whiteKing);
    whiteKing.id = "white-king";
    whiteKing.draggable = true;
    whiteKing.className = "white";
  }

  newDiv.addEventListener("click", function () {

    if (newDiv.querySelector("#possible-moves") !== null && selected !== null) {
      let existingPiece = newDiv.querySelector("img");

      if (existingPiece !== null && existingPiece !== selected) {
        existingPiece.remove();
      }

      newDiv.appendChild(selected);
      if (selectedPiece === "green-king") {
        greenKingCount++;
      }

      if (selectedPiece === "white-king") {
        whiteKingCount++;
      }

      if (selectedPiece === "green-rook") {
        if (selectedI === 0 && selectedJ === 0) {
          leftRookGreenCount++;
        }

        if (selectedI === 0 && selectedJ === 7) {
          rightRookGreenCount++;
        }
      }

      if (selectedPiece === "white-rook") {
        if (selectedI === 7 && selectedJ === 0) {
          leftRookWhiteCount++;
        }

        if (selectedI === 7 && selectedJ === 7) {
          rightRookWhiteCount++;
        }
      }

      if (selectedPiece === "green-king" && i === 0 && j === 6) {
        let rook = board[0][7].querySelector("img");
        rook.remove();
        board[0][5].appendChild(rook);
        greenKingCount++;
        rightRookGreenCount++;
      }

      if (selectedPiece === "green-king" && i === 0 && j === 2) {
        let rook = board[0][0].querySelector("img");
        rook.remove();
        board[0][3].appendChild(rook);
        greenKingCount++;
        leftRookGreenCount++;
      }

      if (selectedPiece === "white-king" && i === 7 && j === 6) {
        let rook = board[7][7].querySelector("img");
        rook.remove();
        board[7][5].appendChild(rook);
        whiteKingCount++;
        rightRookWhiteCount++;
      }

      if (selectedPiece === "white-king" && i === 7 && j === 2) {
        let rook = board[7][0].querySelector("img");
        rook.remove();
        board[7][3].appendChild(rook);
        whiteKingCount++;
        leftRookWhiteCount++;
      }
      sound.currentTime = 0;
      sound.play();
      removeHighlight();
      removeMarkers();
      selected = null;
      count++;
      
      rotateBoard(); // Added board rotation check on move execution

      if (count % 2 !== 0) {
        if (isChecked("white")) {
          let kingPos = kingColor("white");
          highlightThePiecesThatCanBeCaptured(kingPos.row, kingPos.col);
         if (isCheckMate("white")) {
            document.getElementById("winner-para").textContent = "Checkmate! Green wins!";
            document.getElementById("pop-up-overlay").classList.add("active");
          }
        }
      }
      if (count % 2 === 0) {
        if (isChecked("green")) {
          let kingPos = kingColor("green");
          highlightThePiecesThatCanBeCaptured(kingPos.row, kingPos.col);
         if (isCheckMate("green")) {
            document.getElementById("winner-para").textContent = "Checkmate!!! White wins!";
            document.getElementById("pop-up-overlay").classList.add("active");
          }
        }
      }
      return; // Exit early since move it complete
    }

    let clickedImg = newDiv.querySelector("img");
    if (clickedImg) {
      if (count % 2 === 0) {
        if (clickedImg.className === "green") {
          selected = clickedImg;
        } else {
          selected = null;
        }
      } else {
        if (clickedImg.className === "white") {
          selected = clickedImg;
        } else {
          selected = null;
        }
      }
    }
    // --- END ADDED CLICK AND DROP LOGIC ---

    if (currentSeleted !== null) {
      if ((selectedI + selectedJ) % 2 != 0) {
        currentSeleted.style.backgroundColor = "#4e7837";
        currentSeleted = null;

        coordinateOfPieces(i, j);
        removeMarkers();
        if (count % 2 === 0 && selectedPiece.includes("green")) {
          highlightPieces(i, j);
          castlingMove();
          removeHighlight();
          pawnMovement(selectedI, selectedJ);
          knightMovement(selectedI, selectedJ);

          rookMovement(selectedI, selectedJ);

          kingMovement(selectedI, selectedJ);

          bishopMovement(selectedI, selectedJ);

          queenMovement(selectedI, selectedJ);
        }

        if (count % 2 !== 0 && selectedPiece.includes("white")) {
          highlightPieces(i, j);

          removeHighlight();
          castlingMove();
          pawnMovement(selectedI, selectedJ);
          knightMovement(selectedI, selectedJ);

          rookMovement(selectedI, selectedJ);

          kingMovement(selectedI, selectedJ);

          bishopMovement(selectedI, selectedJ);

          queenMovement(selectedI, selectedJ);
        }
      } else {
        currentSeleted.style.backgroundColor = "#ffffff";
        currentSeleted = null;

        coordinateOfPieces(i, j);
        removeMarkers();
        if (count % 2 === 0 && selectedPiece.includes("green")) {
          highlightPieces(i, j);

          removeHighlight();
          castlingMove();
          pawnMovement(selectedI, selectedJ);
          knightMovement(selectedI, selectedJ);
          rookMovement(selectedI, selectedJ);
          kingMovement(selectedI, selectedJ);
          bishopMovement(selectedI, selectedJ);
          queenMovement(selectedI, selectedJ);
        }

        if (count % 2 !== 0 && selectedPiece.includes("white")) {
          highlightPieces(i, j);

          removeHighlight();
          castlingMove();
          pawnMovement(selectedI, selectedJ);
          knightMovement(selectedI, selectedJ);
          rookMovement(selectedI, selectedJ);
          kingMovement(selectedI, selectedJ);
          bishopMovement(selectedI, selectedJ);
          queenMovement(selectedI, selectedJ);
        }
      }
    } else {
      removeMarkers();
      coordinateOfPieces(i, j);
      if (count % 2 === 0 && selectedPiece.includes("green")) {
        removeHighlight();
        highlightPieces(i, j);
        castlingMove();
        pawnMovement(selectedI, selectedJ);
        knightMovement(selectedI, selectedJ);
        rookMovement(selectedI, selectedJ);
        kingMovement(selectedI, selectedJ);
        bishopMovement(selectedI, selectedJ);
        queenMovement(selectedI, selectedJ);
      }

      if (count % 2 !== 0 && selectedPiece.includes("white")) {
        removeHighlight();
        highlightPieces(i, j);
        castlingMove();
        pawnMovement(selectedI, selectedJ);
        knightMovement(selectedI, selectedJ);
        rookMovement(selectedI, selectedJ);
        kingMovement(selectedI, selectedJ);
        bishopMovement(selectedI, selectedJ);
        queenMovement(selectedI, selectedJ);
      }
    }
  });

  newDiv.addEventListener("dragover", function (e) {
    e.preventDefault();
  });

  newDiv.addEventListener("drop", function (e) {
    if (newDiv.querySelector("#possible-moves") !== null) {
      e.preventDefault();
      let existingPiece = newDiv.querySelector("img");

      if (existingPiece !== null) {
        existingPiece.remove();
      }

      newDiv.appendChild(selected);
      if (selectedPiece === "green-king") {
        greenKingCount++;
      }

      if (selectedPiece === "white-king") {
        whiteKingCount++;
      }

      if (selectedPiece === "green-rook") {
        if (selectedI === 0 && selectedJ === 0) {
          leftRookGreenCount++;
        }

        if (selectedI === 0 && selectedJ === 7) {
          rightRookGreenCount++;
        }
      }

      if (selectedPiece === "white-rook") {
        if (selectedI === 7 && selectedJ === 0) {
          leftRookWhiteCount++;
        }

        if (selectedI === 7 && selectedJ === 7) {
          rightRookWhiteCount++;
        }
      }

      if (selectedPiece === "green-king" && i === 0 && j === 6) {
        let rook = board[0][7].querySelector("img");
        rook.remove();
        board[0][5].appendChild(rook);
        greenKingCount++;
        rightRookGreenCount++;
      }

      if (selectedPiece === "green-king" && i === 0 && j === 2) {
        let rook = board[0][0].querySelector("img");
        rook.remove();
        board[0][3].appendChild(rook);
        greenKingCount++;
        leftRookGreenCount++;
      }

      if (selectedPiece === "white-king" && i === 7 && j === 6) {
        let rook = board[7][7].querySelector("img");
        rook.remove();
        board[7][5].appendChild(rook);
        whiteKingCount++;
        rightRookWhiteCount++;
      }

      if (selectedPiece === "white-king" && i === 7 && j === 2) {
        let rook = board[7][0].querySelector("img");
        rook.remove();
        board[7][3].appendChild(rook);
        whiteKingCount++;
        leftRookWhiteCount++;
      }
      sound.currentTime = 0;
      sound.play();
      removeHighlight();
      removeMarkers();
      selected = null;
      count++;
      
      rotateBoard(); 

      if (count % 2 !== 0) {
        if (isChecked("white")) {
          let kingPos = kingColor("white");
          highlightThePiecesThatCanBeCaptured(kingPos.row, kingPos.col);
         if (isCheckMate("white")) {
    document.getElementById("winner-para").textContent = "Checkmate! Green wins!";
    document.getElementById("pop-up-overlay").classList.add("active");
}
        }
      }
      if (count % 2 === 0) {
        if (isChecked("green")) {
          let kingPos = kingColor("green");
          highlightThePiecesThatCanBeCaptured(kingPos.row, kingPos.col);
         if (isCheckMate("green")) {
    document.getElementById("winner-para").textContent = "Checkmate!!! White wins!";
    document.getElementById("pop-up-overlay").classList.add("active");
}
        }
      }
    }
  });
}

for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 8; j++) {
    addElement(i, j);
    movePieces(i, j);
  }
}

addAlphabets();
addNumbers();

function addAlphabets() {
  for (let i = 0; i < 8; i++) {
    let alpDiv = document.createElement("div");
    alpDiv.id = "alpha-squares";
    let styleDiv = document.createTextNode(``);
    alpDiv.textContent = String.fromCharCode(65 + i);
    document.getElementById("main-chess-container").appendChild(alpDiv);
    alpDiv.style.gridRow = "1";
    alpDiv.style.gridColumn = String(i + 2);
  }
}

function addNumbers() {
  for (let i = 0; i < 8; i++) {
    let numDiv = document.createElement("div");
    numDiv.id = "num-squares";
    let styleDiv = document.createTextNode(``);
    numDiv.textContent = `${i + 1}`;
    document.getElementById("main-chess-container").appendChild(numDiv);
    numDiv.style.gridColumn = "1";
    numDiv.style.gridRow = String(i + 2);
  }
}

//this function highlightPieces() hightlight the selected piece position square
function highlightPieces(i, j) {
  let children = board[i][j].childNodes;

  children.forEach((node) => {
    if (node.nodeName === "IMG") {
      board[i][j].style.backgroundColor = "#69923e";
      currentSeleted = board[i][j];
    }
  });
}

//this function coordinatePieces() gives the coordinate of the selected piece
function coordinateOfPieces(i, j) {
  let children = board[i][j].childNodes;

  children.forEach((node) => {
    if (node.nodeName === "IMG") {
      selectedI = i;
      selectedJ = j;

      selectedPiece = node.id;
    }
  });
}

function movePieces(i, j) {
  let enableMove = board[i][j].childNodes;

  enableMove.forEach((node) => {
    if (node.nodeName === "IMG") {
      node.addEventListener("dragstart", function (e) {
        if (count % 2 === 0) {
          if (node.className === "green") {
            selected = e.target;
          } else {
            selected = null;
          }
        } else {
          if (node.className === "white") {
            selected = e.target;
          } else {
            selected = null;
          }
        }
      });
    }
  });
}

//upon clicking another square with a chess piece it removes the previous markers
function removeMarkers() {
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let checkForDots = board[i][j].childNodes;
      checkForDots.forEach((node) => {
        if (node.id === "possible-moves") {
          node.remove();
        }
      });
    }
  }
}

// upon clicking a piece this function possibleMoves highlights the squares where the piece can move
function possibleMoves(i, j) {
  let circDiv = document.createElement("div");
  circDiv.id = "possible-moves";
  board[i][j].appendChild(circDiv);
}

//this function highlights if a piece can be captured or not

//thie function work has not been completer yet

function highlightThePiecesThatCanBeCaptured(i, j) {
  board[i][j].style.backgroundColor = "#b85450";
}

//this function work has not been completed yet

function removeHighlight() {
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      if (board[i][j].style.backgroundColor === "rgb(184, 84, 80)") {
        if ((i + j) % 2 !== 0) {
          board[i][j].style.backgroundColor = "#4e7837";
        } else {
          board[i][j].style.backgroundColor = "#ffffff";
        }
      }
    }
  }
}

function isLegalMove(pieceId, fromRow, fromCol, toRow, toCol) {
  let piece = board[fromRow][fromCol].querySelector("img");

  if (!piece) return false;

  let color = pieceId.split("-")[0];
  let targetPiece = board[toRow][toCol].querySelector("img");

  // cannot capture own piece
  if (targetPiece && targetPiece.id.includes(color)) {
    return false;
  }

  let rowDiff = toRow - fromRow;
  let colDiff = toCol - fromCol;

  let absRow = Math.abs(rowDiff);
  let absCol = Math.abs(colDiff);

  if (pieceId.includes("pawn")) {
    let direction = color === "green" ? 1 : -1;

    if (colDiff === 0 && !targetPiece) {
      if (rowDiff === direction) return true;

      if (
        (fromRow === 1 && color === "green") ||
        (fromRow === 6 && color === "white")
      ) {
        if (
          rowDiff === 2 * direction &&
          !board[fromRow + direction][fromCol].querySelector("img")
        ) {
          return true;
        }
      }
    }

    if (absCol === 1 && rowDiff === direction && targetPiece) {
      return true;
    }

    return false;
  }

  if (pieceId.includes("rook")) {
    if (fromRow !== toRow && fromCol !== toCol) return false;

    if (fromRow === toRow) {
      let start = Math.min(fromCol, toCol) + 1;
      let end = Math.max(fromCol, toCol);

      for (let i = start; i < end; i++) {
        if (board[fromRow][i].querySelector("img")) return false;
      }

      return true;
    }

    if (fromCol === toCol) {
      let start = Math.min(fromRow, toRow) + 1;
      let end = Math.max(fromRow, toRow);

      for (let i = start; i < end; i++) {
        if (board[i][fromCol].querySelector("img")) return false;
      }

      return true;
    }

    return false;
  }

  if (pieceId.includes("bishop")) {
    if (absRow !== absCol) return false;

    let rDir = rowDiff > 0 ? 1 : -1;
    let cDir = colDiff > 0 ? 1 : -1;

    let r = fromRow + rDir;
    let c = fromCol + cDir;

    while (r !== toRow && c !== toCol) {
      if (board[r][c].querySelector("img")) return false;

      r += rDir;
      c += cDir;
    }

    return true;
  }

  if (pieceId.includes("queen")) {
    // rook-like
    if (fromRow === toRow || fromCol === toCol) {
      if (fromRow === toRow) {
        let start = Math.min(fromCol, toCol) + 1;
        let end = Math.max(fromCol, toCol);

        for (let i = start; i < end; i++) {
          if (board[fromRow][i].querySelector("img")) return false;
        }

        return true;
      }

      if (fromCol === toCol) {
        let start = Math.min(fromRow, toRow) + 1;
        let end = Math.max(fromRow, toRow);

        for (let i = start; i < end; i++) {
          if (board[i][fromCol].querySelector("img")) return false;
        }

        return true;
      }
    }

    if (absRow === absCol) {
      let rDir = rowDiff > 0 ? 1 : -1;
      let cDir = colDiff > 0 ? 1 : -1;

      let r = fromRow + rDir;
      let c = fromCol + cDir;

      while (r !== toRow && c !== toCol) {
        if (board[r][c].querySelector("img")) return false;

        r += rDir;
        c += cDir;
      }

      return true;
    }

    return false;
  }

  if (pieceId.includes("knight")) {
    if ((absRow === 2 && absCol === 1) || (absRow === 1 && absCol === 2)) {
      return true;
    }

    return false;
  }

  if (pieceId.includes("king")) {
    if (absRow <= 1 && absCol <= 1) {
      return true;
    }

    return false;
  }

  return false;
}
function isCheckMate(color) {
  if (!isChecked(color)) {
    return false;
  }

  // This loop throughs all the pieces

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let piece = board[i][j].querySelector("img");

      if (piece && piece.id.includes(color)) {
        // checks for all dest sq

        for (let row = 0; row < 8; row++) {
          for (let col = 0; col < 8; col++) {
            // checks if the move is lega;

            if (isLegalMove(piece.id, i, j, row, col)) {
              let movingPiece = board[i][j].querySelector("img");
              let capturedPiece = board[row][col].querySelector("img");

              board[row][col].appendChild(movingPiece);
              if (capturedPiece) board[row][col].removeChild(capturedPiece);

              let stillChecked = isChecked(color);

              board[i][j].appendChild(movingPiece);
              if (capturedPiece) board[row][col].appendChild(capturedPiece);

              if (!stillChecked) return false;
            }
          }
        }
      }
    }
  }
  return true;
}

function castlingMove() {
  if (selectedPiece === "green-king" || selectedPiece === "white-king") {
    if (greenKingCount === 0) {
      if (
        leftRookGreenCount === 0 &&
        board[0][1].querySelector("img") === null &&
        board[0][2].querySelector("img") === null &&
        board[0][3].querySelector("img") === null
      ) {
        possibleMoves(0, 2);
      }
      if (
        rightRookGreenCount === 0 &&
        board[0][5].querySelector("img") === null &&
        board[0][6].querySelector("img") === null
      ) {
        possibleMoves(0, 6);
      }
    }

    if (whiteKingCount === 0) {
      if (
        leftRookWhiteCount === 0 &&
        board[7][1].querySelector("img") === null &&
        board[7][2].querySelector("img") === null &&
        board[7][3].querySelector("img") === null
      ) {
        possibleMoves(7, 2);
      }
      if (
        rightRookWhiteCount === 0 &&
        board[7][5].querySelector("img") === null &&
        board[7][6].querySelector("img") === null
      ) {
        possibleMoves(7, 6);
      }
    }
  }
}

function kingColor(color) {
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let king = board[i][j].querySelector("img");

      if (king && king.id === color + "-king") {
        return {
          row: i,
          col: j,
        };
      }
    }
  }
}

function isChecked(color) {
  let kingPos = kingColor(color);

  let enemyColor;

  if (color === "green") {
    enemyColor = "white";
  } else {
    enemyColor = "green";
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let piece = board[i][j].querySelector("img");

      if (piece && piece.id.includes(enemyColor)) {
        if (canAttackKing(piece.id, i, j, kingPos.row, kingPos.col)) {
          return true;
        }
      }
    }
  }

  return false;
}

function canAttackKing(pieceId, pieceRow, pieceCol, kingRow, kingCol) {
  //dfor pawn

  if (pieceId.includes("pawn")) {
    if (pieceId.includes("green")) {
      if (
        pieceRow + 1 === kingRow &&
        (pieceCol + 1 === kingCol || pieceCol - 1 === kingCol)
      ) {
        return true;
      }
    } else {
      if (
        pieceRow - 1 === kingRow &&
        (pieceCol + 1 === kingCol || pieceCol - 1 === kingCol)
      ) {
        return true;
      }
    }
  }

  // for ro0k

  if (pieceId.includes("rook")) {
    if (pieceRow === kingRow) {
      let start = Math.min(pieceCol, kingCol) + 1;
      let end = Math.max(pieceCol, kingCol);

      for (let i = start; i < end; i++) {
        if (board[pieceRow][i].querySelector("img")) {
          return false;
        }
      }

      return true;
    }

    if (pieceCol === kingCol) {
      let start = Math.min(pieceRow, kingRow) + 1;
      let end = Math.max(pieceRow, kingRow);

      for (let i = start; i < end; i++) {
        if (board[i][pieceCol].querySelector("img")) {
          return false;
        }
      }

      return true;
    }
  }

  // for bishop

  if (pieceId.includes("bishop")) {
    if (Math.abs(pieceRow - kingRow) === Math.abs(pieceCol - kingCol)) {
      let rowDirection = kingRow > pieceRow ? 1 : -1;
      let colDirection = kingCol > pieceCol ? 1 : -1;

      let r = pieceRow + rowDirection;
      let c = pieceCol + colDirection;

      while (r !== kingRow && c !== kingCol) {
        if (board[r][c].querySelector("img")) {
          return false;
        }

        r += rowDirection;
        c += colDirection;
      }

      return true;
    }
  }

  // for queen

  if (pieceId.includes("queen")) {
    if (pieceRow === kingRow) {
      let start = Math.min(pieceCol, kingCol) + 1;
      let end = Math.max(pieceCol, kingCol);

      for (let i = start; i < end; i++) {
        if (board[pieceRow][i].querySelector("img")) {
          return false;
        }
      }

      return true;
    }

    if (pieceCol === kingCol) {
      let start = Math.min(pieceRow, kingRow) + 1;
      let end = Math.max(pieceRow, kingRow);

      for (let i = start; i < end; i++) {
        if (board[i][pieceCol].querySelector("img")) {
          return false;
        }
      }

      return true;
    }

    if (Math.abs(pieceRow - kingRow) === Math.abs(pieceCol - kingCol)) {
      let rowDirection = kingRow > pieceRow ? 1 : -1;
      let colDirection = kingCol > pieceCol ? 1 : -1;

      let r = pieceRow + rowDirection;
      let c = pieceCol + colDirection;

      while (r !== kingRow && c !== kingCol) {
        if (board[r][c].querySelector("img")) {
          return false;
        }

        r += rowDirection;
        c += colDirection;
      }

      return true;
    }
  }

  // for knight

  if (pieceId.includes("knight")) {
    let rowDiff = Math.abs(pieceRow - kingRow);
    let colDiff = Math.abs(pieceCol - kingCol);

    if ((rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2)) {
      return true;
    }
  }

  // for kingg

  if (pieceId.includes("king")) {
    let rowDiff = Math.abs(pieceRow - kingRow);
    let colDiff = Math.abs(pieceCol - kingCol);

    if (rowDiff <= 1 && colDiff <= 1) {
      return true;
    }
  }

  return false;
}
//in this function the pawn movement the its remaining to work on highlught the piece that can be captured
//the work on this function has not been completed yet

//highlightPiecesThatCanBeCapture() has been called for every logic but the function to remove the highlighte square is remaining...
function pawnMovement(i, j) {
  if (selectedPiece === "green-pawn") {
    let destPiece = board[selectedI + 1][selectedJ].querySelector("img");

    let diagPiece1 =
      selectedJ + 1 <= 7
        ? board[selectedI + 1][selectedJ + 1].querySelector("img")
        : null;
    let diagPiece2 =
      selectedJ - 1 >= 0
        ? board[selectedI + 1][selectedJ - 1].querySelector("img")
        : null;

    if (i === 1) {
      if (destPiece !== null) {
        if (diagPiece1 !== null && diagPiece1.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 1);
          possibleMoves(selectedI + 1, selectedJ + 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 1);
          possibleMoves(selectedI + 1, selectedJ - 1);
        }
      } else {
        if (diagPiece1 !== null && diagPiece1.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 1);
          possibleMoves(selectedI + 1, selectedJ + 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 1);
          possibleMoves(selectedI + 1, selectedJ - 1);
        }
        let doubleDestPiece =
          board[selectedI + 2][selectedJ].querySelector("img");
        possibleMoves(selectedI + 1, selectedJ);

        if (doubleDestPiece === null) {
          possibleMoves(selectedI + 2, selectedJ);
        }
      }
    } else {
      if (destPiece !== null) {
        if (diagPiece1 !== null && diagPiece1.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 1);
          possibleMoves(selectedI + 1, selectedJ + 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 1);
          possibleMoves(selectedI + 1, selectedJ - 1);
        }
      } else {
        if (diagPiece1 !== null && diagPiece1.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 1);
          possibleMoves(selectedI + 1, selectedJ + 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "white") {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 1);
          possibleMoves(selectedI + 1, selectedJ - 1);
        }

        possibleMoves(selectedI + 1, selectedJ);
      }
    }
  } else if (selectedPiece === "white-pawn") {
    let destPiece = board[selectedI - 1][selectedJ].querySelector("img");

    let diagPiece1 =
      selectedJ - 1 >= 0
        ? board[selectedI - 1][selectedJ - 1].querySelector("img")
        : null;

    let diagPiece2 =
      selectedJ + 1 <= 7
        ? board[selectedI - 1][selectedJ + 1].querySelector("img")
        : null;

    if (i === 6) {
      if (destPiece !== null) {
        if (diagPiece1 !== null && diagPiece1.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 1);
          possibleMoves(selectedI - 1, selectedJ - 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 1);
          possibleMoves(selectedI - 1, selectedJ + 1);
        }
      } else {
        if (diagPiece1 !== null && diagPiece1.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 1);
          possibleMoves(selectedI - 1, selectedJ - 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 1);
          possibleMoves(selectedI - 1, selectedJ + 1);
        }
        let doubleDestPiece =
          board[selectedI - 2][selectedJ].querySelector("img");
        possibleMoves(selectedI - 1, selectedJ);

        if (doubleDestPiece === null) {
          possibleMoves(selectedI - 2, selectedJ);
        }
      }
    } else {
      if (destPiece !== null) {
        if (diagPiece1 !== null && diagPiece1.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 1);
          possibleMoves(selectedI - 1, selectedJ - 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 1);
          possibleMoves(selectedI - 1, selectedJ + 1);
        }
      } else {
        if (diagPiece1 !== null && diagPiece1.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 1);
          possibleMoves(selectedI - 1, selectedJ - 1);
        }
        if (diagPiece2 !== null && diagPiece2.className === "green") {
          highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 1);
          possibleMoves(selectedI - 1, selectedJ + 1);
        }

        possibleMoves(selectedI - 1, selectedJ);
      }
    }
  }
}

//the highlight on enemy piece remains in this function and every other functions below this
function knightMovement(i, j) {
  if (selectedPiece === "green-knight" || selectedPiece === "white-knight") {
    if (selectedI - 2 >= 0 && selectedJ - 1 >= 0) {
      let destPiece = board[selectedI - 2][selectedJ - 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI - 2, selectedJ - 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 2, selectedJ - 1);
        possibleMoves(selectedI - 2, selectedJ - 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 2, selectedJ - 1);
        possibleMoves(selectedI - 2, selectedJ - 1);
      }
    }
    if (selectedI - 2 >= 0 && selectedJ + 1 <= 7) {
      let destPiece = board[selectedI - 2][selectedJ + 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI - 2, selectedJ + 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 2, selectedJ + 1);
        possibleMoves(selectedI - 2, selectedJ + 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 2, selectedJ + 1);
        possibleMoves(selectedI - 2, selectedJ + 1);
      }
    }

    if (selectedI - 1 >= 0 && selectedJ + 2 <= 7) {
      let destPiece = board[selectedI - 1][selectedJ + 2].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI - 1, selectedJ + 2);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 2);
        possibleMoves(selectedI - 1, selectedJ + 2);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 2);
        possibleMoves(selectedI - 1, selectedJ + 2);
      }
    }

    if (selectedI - 1 >= 0 && selectedJ - 2 >= 0) {
      let destPiece = board[selectedI - 1][selectedJ - 2].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI - 1, selectedJ - 2);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 2);
        possibleMoves(selectedI - 1, selectedJ - 2);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 2);
        possibleMoves(selectedI - 1, selectedJ - 2);
      }
    }

    if (selectedI + 2 <= 7 && selectedJ - 1 >= 0) {
      let destPiece = board[selectedI + 2][selectedJ - 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI + 2, selectedJ - 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 2, selectedJ - 1);
        possibleMoves(selectedI + 2, selectedJ - 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 2, selectedJ - 1);
        possibleMoves(selectedI + 2, selectedJ - 1);
      }
    }

    if (selectedI + 2 <= 7 && selectedJ + 1 <= 7) {
      let destPiece = board[selectedI + 2][selectedJ + 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI + 2, selectedJ + 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 2, selectedJ + 1);
        possibleMoves(selectedI + 2, selectedJ + 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 2, selectedJ + 1);
        possibleMoves(selectedI + 2, selectedJ + 1);
      }
    }

    if (selectedI + 1 <= 7 && selectedJ - 2 >= 0) {
      let destPiece = board[selectedI + 1][selectedJ - 2].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI + 1, selectedJ - 2);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 2);
        possibleMoves(selectedI + 1, selectedJ - 2);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 2);
        possibleMoves(selectedI + 1, selectedJ - 2);
      }
    }

    if (selectedI + 1 <= 7 && selectedJ + 2 <= 7) {
      let destPiece = board[selectedI + 1][selectedJ + 2].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI + 1, selectedJ + 2);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 2);
        possibleMoves(selectedI + 1, selectedJ + 2);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 2);
        possibleMoves(selectedI + 1, selectedJ + 2);
      }
    }
  }
}

function rookMovement() {
  if (selectedPiece === "green-rook") {
    for (let r = selectedI + 1; r <= 7; r++) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ + 1; r <= 7; r++) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }

    for (let r = selectedI - 1; r >= 0; r--) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ - 1; r >= 0; r--) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }
  } else if (selectedPiece === "white-rook") {
    for (let r = selectedI + 1; r <= 7; r++) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ + 1; r <= 7; r++) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }

    for (let r = selectedI - 1; r >= 0; r--) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ - 1; r >= 0; r--) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }
  }
}

function kingMovement(i, j) {
  if (selectedPiece === "green-king" || selectedPiece === "white-king") {
    if (selectedI - 1 >= 0) {
      let destPiece = board[selectedI - 1][selectedJ].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI - 1, selectedJ);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ);
        possibleMoves(selectedI - 1, selectedJ);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ);
        possibleMoves(selectedI - 1, selectedJ);
      }
    }
    if (selectedI + 1 <= 7) {
      let destPiece = board[selectedI + 1][selectedJ].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI + 1, selectedJ);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        {
          highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ);
          possibleMoves(selectedI + 1, selectedJ);
        }
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ);
        possibleMoves(selectedI + 1, selectedJ);
      }
    }

    if (selectedJ - 1 >= 0) {
      let destPiece = board[selectedI][selectedJ - 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI, selectedJ - 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI, selectedJ - 1);
        possibleMoves(selectedI, selectedJ - 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI, selectedJ - 1);
        possibleMoves(selectedI, selectedJ - 1);
      }
    }

    if (selectedJ + 1 <= 7) {
      let destPiece = board[selectedI][selectedJ + 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI, selectedJ + 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI, selectedJ + 1);
        possibleMoves(selectedI, selectedJ + 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI, selectedJ + 1);
        possibleMoves(selectedI, selectedJ + 1);
      }
    }

    if (selectedI + 1 <= 7 && selectedJ - 1 >= 0) {
      let destPiece = board[selectedI + 1][selectedJ - 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI + 1, selectedJ - 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 1);
        possibleMoves(selectedI + 1, selectedJ - 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ - 1);
        possibleMoves(selectedI + 1, selectedJ - 1);
      }
    }

    if (selectedI + 1 <= 7 && selectedJ + 1 <= 7) {
      let destPiece = board[selectedI + 1][selectedJ + 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI + 1, selectedJ + 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 1);
        possibleMoves(selectedI + 1, selectedJ + 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI + 1, selectedJ + 1);
        possibleMoves(selectedI + 1, selectedJ + 1);
      }
    }

    if (selectedI - 1 >= 0 && selectedJ - 1 >= 0) {
      let destPiece = board[selectedI - 1][selectedJ - 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI - 1, selectedJ - 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 1);
        possibleMoves(selectedI - 1, selectedJ - 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ - 1);
        possibleMoves(selectedI - 1, selectedJ - 1);
      }
    }

    if (selectedI - 1 >= 0 && selectedJ + 1 <= 7) {
      let destPiece = board[selectedI - 1][selectedJ + 1].querySelector("img");

      if (destPiece === null) {
        possibleMoves(selectedI - 1, selectedJ + 1);
      } else if (
        selectedPiece.includes("green") &&
        destPiece.className === "white"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 1);
        possibleMoves(selectedI - 1, selectedJ + 1);
      } else if (
        selectedPiece.includes("white") &&
        destPiece.className === "green"
      ) {
        highlightThePiecesThatCanBeCaptured(selectedI - 1, selectedJ + 1);
        possibleMoves(selectedI - 1, selectedJ + 1);
      }
    }
  }
}

function bishopMovement(i, j) {
  if (selectedPiece === "green-bishop") {
    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ + r <= 7) {
        if (board[selectedI - r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ + r);
            possibleMoves(selectedI - r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ + r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ - r >= 0) {
        if (board[selectedI + r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ - r);
            possibleMoves(selectedI + r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ - r >= 0) {
        if (board[selectedI - r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ - r);
            possibleMoves(selectedI - r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ + r <= 7) {
        if (board[selectedI + r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ + r);
            possibleMoves(selectedI + r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ + r);
        }
      }
    }
  } else if (selectedPiece === "white-bishop") {
    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ + r <= 7) {
        if (board[selectedI - r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ + r);
            possibleMoves(selectedI - r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ + r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ - r >= 0) {
        if (board[selectedI + r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ - r);
            possibleMoves(selectedI + r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ - r >= 0) {
        if (board[selectedI - r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ - r);
            possibleMoves(selectedI - r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ + r <= 7) {
        if (board[selectedI + r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ + r);
            possibleMoves(selectedI + r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ + r);
        }
      }
    }
  }
}

function queenMovement(i, j) {
  if (selectedPiece === "green-queen") {
    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ + r <= 7) {
        if (board[selectedI - r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ + r);
            possibleMoves(selectedI - r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ + r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ - r >= 0) {
        if (board[selectedI + r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ - r);
            possibleMoves(selectedI + r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ - r >= 0) {
        if (board[selectedI - r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ - r);
            possibleMoves(selectedI - r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ + r <= 7) {
        if (board[selectedI + r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ + r);
            possibleMoves(selectedI + r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("green") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ + r);
        }
      }
    }

    for (let r = selectedI + 1; r <= 7; r++) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ + 1; r <= 7; r++) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }

    for (let r = selectedI - 1; r >= 0; r--) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ - 1; r >= 0; r--) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("green") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }
  } else if (selectedPiece === "white-queen") {
    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ + r <= 7) {
        if (board[selectedI - r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ + r);
            possibleMoves(selectedI - r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ + r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ - r >= 0) {
        if (board[selectedI + r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ - r);
            possibleMoves(selectedI + r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI - r >= 0 && selectedJ - r >= 0) {
        if (board[selectedI - r][selectedJ - r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI - r, selectedJ - r);
            possibleMoves(selectedI - r, selectedJ - r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI - r][selectedJ - r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI - r, selectedJ - r);
        }
      }
    }

    for (let r = 1; r <= 7; r++) {
      if (selectedI + r <= 7 && selectedJ + r <= 7) {
        if (board[selectedI + r][selectedJ + r].querySelector("img") !== null) {
          if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "green"
          ) {
            highlightThePiecesThatCanBeCaptured(selectedI + r, selectedJ + r);
            possibleMoves(selectedI + r, selectedJ + r);
            break;
          } else if (
            selectedPiece.includes("white") &&
            board[selectedI + r][selectedJ + r].querySelector("img")
              .className === "white"
          ) {
            break;
          }
        } else {
          possibleMoves(selectedI + r, selectedJ + r);
        }
      }
    }

    for (let r = selectedI + 1; r <= 7; r++) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ + 1; r <= 7; r++) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }

    for (let r = selectedI - 1; r >= 0; r--) {
      if (board[r][selectedJ].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(r, selectedJ);
          possibleMoves(r, selectedJ);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[r][selectedJ].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(r, selectedJ);
      }
    }

    for (let r = selectedJ - 1; r >= 0; r--) {
      if (board[selectedI][r].querySelector("img") !== null) {
        if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "green"
        ) {
          highlightThePiecesThatCanBeCaptured(selectedI, r);
          possibleMoves(selectedI, r);
          break;
        } else if (
          selectedPiece.includes("white") &&
          board[selectedI][r].querySelector("img").className === "white"
        ) {
          break;
        }
      } else {
        possibleMoves(selectedI, r);
      }
    }
  }
}


function rotateBoard() {
  const container = document.getElementById("main-chess-container");
  const pieces = document.querySelectorAll("img");
  const numSquares = document.querySelectorAll("#num-squares");
  const alphaSquares = document.querySelectorAll("#alpha-squares");
  

  let rotationAngle = (count % 2 === 0) ? "180deg" : "0deg";
  
  if (container) {
      container.style.transform = `rotate(${rotationAngle})`;
      container.style.transition = "transform 0.5s ease-in-out";
  }
  
  pieces.forEach(p => {
      p.style.transform = `rotate(${rotationAngle})`;
      p.style.transition = "transform 0.5s ease-in-out";
  });
  
  numSquares.forEach(n => {
      n.style.transform = `rotate(${rotationAngle})`;
      n.style.transition = "transform 0.5s ease-in-out";
  });
  
  alphaSquares.forEach(a => {
      a.style.transform = `rotate(${rotationAngle})`;
      a.style.transition = "transform 0.5s ease-in-out";
  });
}
