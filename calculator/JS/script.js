const numbers = document.querySelectorAll(".numbers"),
  symbols = document.querySelectorAll(".symbols"),
  symbolBox = document.getElementById("symbolBox"),
  firstVal = document.getElementById("inputFirstValue"),
  secondVal = document.getElementById("inputSecondValue"),
  clearBtns = document.querySelectorAll(".clear"),
  resultBox = document.getElementById("result"),
  equlasBtn = document.getElementById("equlasBtn"),
  dotBtn = document.getElementById("dotBtn");

let firstNumber = "",
  secondNumber = "",
  oprator = "",
  result = "",
  done = false;
const MAX_LENGTH = 12;

const displayingValues = () => {
  firstVal.innerHTML = firstNumber;
  secondVal.innerHTML = secondNumber;
  symbolBox.innerHTML = oprator;
  if (result !== "") {
    resultBox.innerHTML = `= ${result}`;
  } else {
    resultBox.innerHTML = secondNumber || firstNumber || "0";
  }
};

const resetAll = () => {
  firstNumber = "";
  secondNumber = "";
  oprator = "";
  result = "";
  done = false;
};

const startFromResult = () => {
  if (!done) return;
  firstNumber = result === "Error" ? "" : String(result);
  secondNumber = "";
  oprator = "";
  result = "";
  done = false;
};

const addToNumber = (value) => {
  if (done) resetAll();
  if (oprator == "") {
    if (firstNumber.length >= MAX_LENGTH) return;
    firstNumber = firstNumber == "0" && value != "." ? value : firstNumber + value;
  } else {
    if (secondNumber.length >= MAX_LENGTH) return;
    secondNumber = secondNumber == "0" && value != "." ? value : secondNumber + value;
  }
  displayingValues();
};

const setNumber = () => {
  numbers.forEach((number) => {
    number.addEventListener("click", () => addToNumber(number.innerHTML));
  });
};

const addDot = () => {
  if (done) resetAll();
  const current = oprator == "" ? firstNumber : secondNumber;
  if (current.includes(".")) return;
  addToNumber(current == "" ? "0." : ".");
};

const calculate = () => {
  const a = +firstNumber,
    b = +secondNumber;
  let value;
  if (oprator == "x") {
    value = a * b;
  } else if (oprator == "/") {
    if (b === 0) return "Error";
    value = a / b;
  } else if (oprator == "+") {
    value = a + b;
  } else if (oprator == "-") {
    value = a - b;
  } else if (oprator == "%") {
    if (b === 0) return "Error";
    value = a % b;
  }
  return parseFloat(value.toFixed(10));
};

const setOperator = (symbol) => {
  startFromResult();
  if (firstNumber == "" || firstNumber == "-") return;
  if (secondNumber != "") {
    const value = calculate();
    if (value === "Error") {
      resetAll();
      result = "Error";
      done = true;
      displayingValues();
      return;
    }
    firstNumber = String(value);
    secondNumber = "";
  }
  oprator = symbol;
  displayingValues();
};

const setSybols = () => {
  symbols.forEach((symbol) => {
    symbol.addEventListener("click", () => setOperator(symbol.innerHTML));
  });
};

const deleteLast = () => {
  if (done) {
    startFromResult();
  } else if (secondNumber != "") {
    secondNumber = secondNumber.slice(0, -1);
  } else if (oprator != "") {
    oprator = "";
  } else {
    firstNumber = firstNumber.slice(0, -1);
  }
  displayingValues();
};

const clearing = () => {
  clearBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.innerHTML == "C") {
        deleteLast();
      } else {
        resetAll();
        displayingValues();
      }
    });
  });
};

const equals = () => {
  if (firstNumber == "" || oprator == "" || secondNumber == "" || done) return;
  result = calculate();
  done = true;
  displayingValues();
};

const calculting = () => {
  equlasBtn.addEventListener("click", equals);
  dotBtn.addEventListener("click", addDot);
};

const keyboard = () => {
  document.addEventListener("keydown", (e) => {
    if (/^[0-9]$/.test(e.key)) addToNumber(e.key);
    else if (e.key == ".") addDot();
    else if (["+", "-", "/", "%"].includes(e.key)) setOperator(e.key);
    else if (e.key == "*" || e.key == "x") setOperator("x");
    else if (e.key == "Enter" || e.key == "=") {
      e.preventDefault();
      equals();
    } else if (e.key == "Backspace") deleteLast();
    else if (e.key == "Escape") {
      resetAll();
      displayingValues();
    }
  });
};

const RUN_APP = () => {
  setNumber();
  setSybols();
  clearing();
  calculting();
  keyboard();
  displayingValues();
};

RUN_APP();
