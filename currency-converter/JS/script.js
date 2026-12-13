const input = document.querySelector("#amountInput"),
  forOne = document.querySelector("#oneDollar"),
  totalAmount = document.querySelector("#totalAmount"),
  from = document.querySelector("#from"),
  to = document.querySelector("#to"),
  h1 = document.querySelector("#title"),
  updated = document.querySelector("#updated");
let value = "",
  rates = {},
  listFilled = false;

const API_URL = "https://open.er-api.com/v6/latest/";
const currencyName = new Intl.DisplayNames(["en"], { type: "currency" });

function validateValue(s) {
  var rgx = /^[0-9]*\.?[0-9]*$/;
  return s.match(rgx);
}

function validation() {
  if (input.value.includes(",")) {
    input.value = input.value.replace(",", ".");
  }

  if (!validateValue(input.value)) {
    input.value = input.value.substring(0, input.value.length - 1);
  }

  value = input.value;
  calc();
}

function getName(code) {
  try {
    return currencyName.of(code);
  } catch {
    return code;
  }
}

function findUserCurrency() {
  for (const language of navigator.languages) {
    const region = (language.split("-")[1] || "").toUpperCase();
    for (const currency_code in country_code) {
      if (country_code[currency_code] == region && rates[currency_code] && currency_code != "USD") {
        return currency_code;
      }
    }
  }
  return "TRY";
}

function fillLists() {
  const codes = Object.keys(rates).sort();
  const userCurrency = findUserCurrency();
  from.innerHTML = "";
  to.innerHTML = "";

  for (const currency_code of codes) {
    let selectedF = currency_code == "USD" ? "selected" : "";
    from.innerHTML += `<option value="${currency_code}" ${selectedF}>${currency_code}</option>`;

    let selectedT = currency_code == userCurrency ? "selected" : "";
    to.innerHTML += `<option value="${currency_code}" ${selectedT}>${currency_code}</option>`;
  }
  listFilled = true;
}

async function getRates() {
  h1.innerHTML = "Loading rates...";
  try {
    const res = await fetch(API_URL + from.value);
    const data = await res.json();
    if (data.result !== "success") throw new Error(data["error-type"]);

    rates = data.rates;
    if (!listFilled) fillLists();
    updated.innerHTML = `Rates updated: ${data.time_last_update_utc.slice(5, 16)}`;
    calc();
  } catch (err) {
    console.error(err);
    h1.innerHTML = "Could not load the rates";
    forOne.innerHTML = "Check your internet connection and try again";
    totalAmount.innerHTML = "";
  }
}

function formatNumber(n, digits) {
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}

function calc() {
  const rate = rates[to.value];
  if (!rate) return;

  h1.innerHTML = `1 ${getName(from.value)} =`;
  forOne.innerHTML = `${formatNumber(rate, rate < 0.01 ? 6 : 4)} ${getName(to.value)}`;

  if (value == "" || value == ".") {
    totalAmount.innerHTML = `Total Amount:`;
  } else {
    const total = (+value * rate).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    totalAmount.innerHTML = `Total Amount: ${total} ${to.value}`;
  }
}

input.addEventListener("input", validation);
from.addEventListener("change", getRates);
to.addEventListener("change", calc);
window.addEventListener("load", getRates);
