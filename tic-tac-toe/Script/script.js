//* selecting elements start
const COLUMNS = 3,
  ROWS = 3,
  buttons = document.querySelectorAll("#buttons button"),
  buttonsBox = document.getElementById("buttons"),
  slider = document.querySelector("#details .slider"),
  boxes = document.querySelectorAll("#playArea div"),
  noWinner = document.getElementById("noWinner"),
  winner = document.querySelector("#resultBox p span"),
  noWinnerRest = document.querySelector("#noWinner button"),
  withWinnerRest = document.querySelector("#resultBox button"),
  resultBox = document.getElementById("resultBox"),
  playBoard = document.getElementById("playBoard");

//! selecting elements end

//* variables start
let theTurn = "";
//! variables end

//* function declaration start
const firstSelect = () => {
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.id == "x") {
        theTurn = "x";
      } else {
        theTurn = "o";
        slider.classList.add("o");
      }
      buttonsBox.classList.add("off");
      playBoard.classList.add("on");
    });
  });
};

const game = () => {
  boxes.forEach((box) => {
    box.addEventListener("click", () => {
      if (theTurn == "x") {
        box.innerHTML = "X";
        box.style.cssText = ` pointer-events: none;`;
        theTurn = "o";
        slider.classList.add("o");
      } else {
        box.innerHTML = "O";
        box.style.cssText = ` pointer-events: none;`;
        theTurn = "x";
        slider.classList.remove("o");
      }
    });
  });
};

const checkingWins = () => {
  const arr = [...boxes];
  const rows = [];
  const cols = [];
  const rightX = [];
  const leftX = [];

  const makeX = () => {
    const arr = [...boxes];
    for (let i = 0; i < arr.length; i += 4) {
      leftX.push(arr[i].innerHTML);
    }

    for (let j = 2; j < arr.length - 1; j += 2) {
      rightX.push(arr[j].innerHTML);
    }
  };

  const makeRows = () => {
    for (let i = 0; i < ROWS; i++) {
      rows.push([]);
      for (let j = 0; j < COLUMNS; j++) {
        rows[i].push(arr[0].innerHTML);
        arr.splice(0, 1);
      }
    }
  };

  const makeCols = () => {
    for (let i = 0; i < COLUMNS; i++) {
      cols.push([]);
      for (let j = 0; j < ROWS; j++) {
        cols[i].push(rows[j][i]);
      }
    }
  };

  const CheckRows = () => {
    const arr = [...rows];
    for (let i = 0; i < ROWS; i++) {
      const check = arr[i].every((ele) => ele === arr[i][0] && ele !== "");
      if (check === true) {
        playBoard.classList.remove("on");
        if (arr[i][0] === "O") {
          resultBox.classList.add("on");
          winner.innerHTML = "O";
        } else {
          resultBox.classList.add("on");
          winner.innerHTML = "X";
        }
      }
    }
  };

  const CheckCols = () => {
    const arr = [...cols];
    for (let i = 0; i < COLUMNS; i++) {
      const check = arr[i].every((ele) => ele === arr[i][0] && ele !== "");
      if (check === true) {
        playBoard.classList.remove("on");
        if (arr[i][0] === "O") {
          resultBox.classList.add("on");
          winner.innerHTML = "O";
        } else {
          resultBox.classList.add("on");
          winner.innerHTML = "X";
        }
      }
    }
  };

  const checkX = () => {
    const checkRightX = rightX.every((ele) => ele === rightX[0] && ele !== "");
    if (checkRightX === true) {
      playBoard.classList.remove("on");
      if (rightX[0] === "O") {
        resultBox.classList.add("on");
        winner.innerHTML = "O";
      } else {
        resultBox.classList.add("on");
        winner.innerHTML = "X";
      }
    }

    const checkLeftX = leftX.every((ele) => ele === leftX[0] && ele !== "");
    if (checkLeftX === true) {
      playBoard.classList.remove("on");
      if (leftX[0] === "O") {
        resultBox.classList.add("on");
        winner.innerHTML = "O";
      } else {
        resultBox.classList.add("on");
        winner.innerHTML = "X";
      }
    }
  };
  const allFalse = () => {
    const values = [];
    boxes.forEach((ele) => {
      if (ele.innerHTML !== "") {
        values.push("full");
      } else {
        values.push("empty");
      }
    });
    const check = values.every((val) => val === "full");
    if (check) {
      playBoard.classList.remove("on")
      resultBox.classList.remove("on");
      noWinner.classList.add("on");
    }
  };

  makeRows();
  CheckRows();
  makeCols();
  CheckCols();
  makeX();
  checkX();
  allFalse();
};

const restGame = () => {
  noWinnerRest.addEventListener("click", () => {
    location.reload()
  })
  withWinnerRest.addEventListener("click", () => {
    location.reload()
  })
}

//! function declaration end

//* Run App start
function RUN_APP() {
  window.addEventListener("load", firstSelect);
  game();
  boxes.forEach((box) => {
    box.addEventListener("click", () => {
      checkingWins();
    });
  });
  restGame()
}

RUN_APP();

//! Run App end

//! ============================================================================test===================================================================================
