const input = document.getElementById("prompt"),
  lines = document.getElementById("numberOfLines"),
  betVal = document.getElementById("betPerLine"),
  inputParagraph = document.getElementById("inputParagraph"),
  linesParagraph = document.getElementById("linesParagraph"),
  betParagraph = document.getElementById("betParagraph"),
  eleContainer = document.querySelectorAll("#eleContainer .ele"),
  button = document.getElementById("FunctionRun"),
  depositButton = document.getElementById("depositButton"),
  message = document.getElementById("message"),
  showBalance = document.getElementById("balance");

let amount,
  numberOfLines,
  bet,
  balance = 0,
  reelResult,
  reversedReelResult;
const ROWS = 3;
const COLS = 3;

const SYMBOL_COUNT = {
  A: 2,
  B: 4,
  C: 6,
  D: 8,
};

const SYMBOL_VALUE = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
};

const SYMBOL_COLOR = {
  A: "#00ff18",
  B: "#00cbff",
  C: "#ff00e0",
  D: "#fff",
};

function validateValue(s) {
  var rgx = /^[0-9]*\.?[0-9]*$/;
  return s.match(rgx);
}

function setinputValue() {

  if (input.value.includes(",")) {
    input.value = input.value.replace(",", ".");
  }

  if (!validateValue(input.value)) {
    input.value = input.value.substring(0, input.value.length - 1);
    inputParagraph.classList.add("error");
  } else {
    inputParagraph.classList.remove("error");
  }

  if (isNaN(input.value) === true) {
    console.log("error");
  } else {
    amount = parseFloat(input.value);
  }
}

const updateBalance = () => {
  balance = Math.round(balance * 100) / 100;
  showBalance.innerHTML = `Your Balance is: ${balance}$`;
};

const showMessage = (text, type) => {
  message.innerHTML = text;
  message.className = `message ${type}`;
};

const addDeposit = () => {
  if (!amount || amount <= 0) {
    showMessage("Enter a deposit amount first", "lose");
    return;
  }
  balance += amount;
  updateBalance();
  showMessage(`${amount}$ added to your balance`, "info");
  amount = undefined;
  input.value = "";
};

function setLinesNumber() {
  if (isNaN(parseFloat(lines.value)) || lines.value <= 0 || lines.value > 3) {
    lines.value = lines.value.substring(0, lines.value.length - 1);
    linesParagraph.classList.add("error");
    numberOfLines = undefined;
  } else {
    linesParagraph.classList.remove("error");
    numberOfLines = parseInt(lines.value);
  }
}

const getBet = () => {
  if (betVal.value.includes(",")) {
    betVal.value = betVal.value.replace(",", ".");
  }
  if (!validateValue(betVal.value)) {
    betVal.value = betVal.value.substring(0, betVal.value.length - 1);
    betParagraph.classList.add("error");
  } else {
    betParagraph.classList.remove("error");
  }

  bet = parseFloat(betVal.value);
  const maxBet = Math.floor((balance / (numberOfLines || 1)) * 100) / 100;

  if (bet > maxBet) {
    bet = undefined;
    betParagraph.innerHTML = `please enter value between (0 < V <= ${maxBet})`;
    betParagraph.classList.add("error1");
  } else {
    betParagraph.innerHTML = `please enter only numbers !!!`;
    betParagraph.classList.remove("error1");
  }
};

const spin = () => {
  const symbols = [];
  for (const [symbol, count] of Object.entries(SYMBOL_COUNT)) {
    for (let i = 0; i < count; i++) {
      symbols.push(symbol);
    }
  }

  const reels = [[], [], []];

  for (let i = 0; i < COLS; i++) {
    const reelSymbols = [...symbols];
    for (let j = 0; j < ROWS; j++) {
      const randomeIndex = Math.floor(Math.random() * reelSymbols.length);
      const selectedSymbol = reelSymbols[randomeIndex];
      reels[i].push(selectedSymbol);
      reelSymbols.splice(randomeIndex, 1);
    }
  }
  reelResult = [...reels];
};

const reverse = () => {
  const rows = [];
  for (let i = 0; i < ROWS; i++) {
    rows.push([]);
    for (let j = 0; j < COLS; j++) {
      rows[i].push(reelResult[j][i]);
    }
  }
  reversedReelResult = rows;
};

const symbolColor = () => {
  eleContainer.forEach((ele) => {
    for (const key in SYMBOL_COLOR) {
      if (ele.innerHTML === key) {
        ele.style.color = SYMBOL_COLOR[key];
      }
    }
  });
};

const checkTheWins = (rows, bet, lines) => {
  let winnings = 0;
  for (let row = 0; row < lines; row++) {
    const symbols = rows[row];
    let allSame = true;
    for (const symbol of symbols) {
      if (symbol != symbols[0]) {
        allSame = false;
        break;
      }
    }
    if (allSame) {
      winnings += bet * SYMBOL_VALUE[symbols[0]];
      for (let col = 0; col < COLS; col++) {
        eleContainer[row * COLS + col].classList.add("win");
      }
    }
  }
  return winnings;
};

const markLines = () => {
  eleContainer.forEach((ele, i) => {
    ele.classList.remove("win");
    ele.classList.toggle("off", Math.floor(i / COLS) >= (numberOfLines || ROWS));
  });
};

const displaySymbols = () => {
  if (!bet || !numberOfLines) {
    showMessage("Enter the number of lines and the bet first", "lose");
    return;
  }

  const totalBet = bet * numberOfLines;
  if (totalBet > balance) {
    showMessage(`Not enough balance, total bet is ${totalBet}$`, "lose");
    return;
  }

  balance -= totalBet;
  markLines();
  spin();
    reverse();
    eleContainer[0].innerHTML = reelResult[0][0];
    eleContainer[3].innerHTML = reelResult[0][1];
    eleContainer[6].innerHTML = reelResult[0][2];
    eleContainer[1].innerHTML = reelResult[1][0];
    eleContainer[4].innerHTML = reelResult[1][1];
    eleContainer[7].innerHTML = reelResult[1][2];
    eleContainer[2].innerHTML = reelResult[2][0];
    eleContainer[5].innerHTML = reelResult[2][1];
    eleContainer[8].innerHTML = reelResult[2][2];
    symbolColor();
    const winnings = checkTheWins(reversedReelResult, bet, numberOfLines);
    balance += winnings;
    updateBalance();

    if (winnings > 0) {
      showMessage(`You won ${winnings}$ !`, "win");
    } else if (balance <= 0) {
      showMessage("Game over, add a deposit to play again", "lose");
    } else {
      showMessage(`You lost ${totalBet}$, try again`, "lose");
    }
};

input.addEventListener("input", setinputValue);
lines.addEventListener("input", () => {
  setLinesNumber();
  markLines();
  getBet();
});
betVal.addEventListener("input", getBet);
depositButton.addEventListener("click", addDeposit);
button.addEventListener("click", displaySymbols);
symbolColor();
