const text_input = document.querySelector("[data-convert]");
const code_input = document.querySelector("[data-read]");
const text_output = document.querySelector("[data-convert-output]");
const code_output = document.querySelector("[data-read-output]");
const copy_code_btn = document.querySelector("[data-copy-code]");
const send_code_btn = document.querySelector("[data-send-code]");
const copy_text_btn = document.querySelector("[data-copy-text]");
const clear_btn = document.querySelector("[data-clear]");
const matrix_table = document.querySelector("[data-matrix]");
const toast = document.querySelector("[data-toast]");

let arr = [
  ["A", "a", "B", "b", "C", "c", "K", "k", "D", "d"],
  ["E", "e", "F", "f", "G", "g", "H", "h", "I", "i"],
  ["J", "j", "L", "l", "M", "m", "N", "n", "O", "o"],
  ["P", "p", "Q", "q", "R", "r", "S", "s", "T", "t"],
  ["U", "u", "V", "v", "W", "w", "X", "x", "Y", "y"],
  ["Z", "z"],
  ["ذ", "د", "خ", "ح", "ج", "ث", "ت", "ب", "أ", "ا"],
  ["غ", "ع", "ظ", "ط", "ض", "ص", "ش", "س", "ز", "ر"],
  ["ة", "ي", "و", "ه", "ن", "م", "ل", "ك", "ق", "ف"],
  ["ئ", "ء", "ؤ", "ى"],
  ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  ["/", "*", "-", "+", "=", "(", ")", "&", "^", "%"],
  ["$", "#", "@", "!", ">", "<", "`", "~", "|", "\\"],
  ["_", ".", ",", " ", "‘", "÷", "[", "]", "{", "}"],
  [";", ":", "'", '"'],
];

function getCode() {
  let input = text_input.value;
  if (input == undefined) return (text_output.innerHTML = "enter text");
  let result = "";
  for (let j = 0; j < input.length; j++) {
    let h = 0;
    let v = 0;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].includes(input[j])) {
        h += arr.indexOf(arr[i]) + 1;
        v += arr[i].indexOf(input[j]) + 1;
      }
    }
    result += " " + ".".repeat(h) + " " + ".".repeat(v) + " ";
  }

  text_output.textContent = result.trim();
  highlightMatrix();
}

const readCode = () => {
  let input = code_input.value.split(" ").filter((part) => part.length != 0);
  let result = "";

  const length = Math.floor(input.length / 2);
  for (let i = 0; i < length; i++) {
    let h = input.splice(0, 1)[0].length - 1;
    let v = input.splice(0, 1)[0].length - 1;
    result += arr[h] && arr[h][v] ? arr[h][v] : "?";
  }

  code_output.textContent = result;
};

const buildMatrix = () => {
  let html = "<tr><th></th>";
  for (let v = 1; v <= 10; v++) html += `<th>${v}</th>`;
  html += "</tr>";

  arr.forEach((row, h) => {
    html += `<tr><th>${h + 1}</th>`;
    for (let v = 0; v < 10; v++) {
      const char = row[v] == undefined ? "" : row[v] == " " ? "␣" : row[v];
      html += `<td data-cell="${h}-${v}">${char}</td>`;
    }
    html += "</tr>";
  });

  matrix_table.innerHTML = html;
};

const highlightMatrix = () => {
  matrix_table.querySelectorAll(".hit").forEach((cell) => cell.classList.remove("hit"));
  for (const char of text_input.value) {
    arr.forEach((row, h) => {
      const v = row.indexOf(char);
      if (v != -1) matrix_table.querySelector(`[data-cell="${h}-${v}"]`).classList.add("hit");
    });
  }
};

const showToast = (text) => {
  toast.innerHTML = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
};

const copyText = (text, message) => {
  if (text == "") return showToast("Nothing to copy yet");
  navigator.clipboard
    .writeText(text)
    .then(() => showToast(message))
    .catch(() => showToast("Could not copy, select it manually"));
};

const sendCode = () => {
  if (text_output.textContent == "") return showToast("Type a message first");
  code_input.value = text_output.textContent;
  readCode();
  code_input.focus();
};

const clearAll = () => {
  text_input.value = "";
  code_input.value = "";
  getCode();
  readCode();
  text_input.focus();
};

text_input.addEventListener("input", getCode);
code_input.addEventListener("input", readCode);
copy_code_btn.addEventListener("click", () => copyText(text_output.textContent, "Code copied!"));
copy_text_btn.addEventListener("click", () => copyText(code_output.textContent, "Message copied!"));
send_code_btn.addEventListener("click", sendCode);
clear_btn.addEventListener("click", clearAll);

buildMatrix();
