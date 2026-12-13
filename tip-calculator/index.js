
let bForm = document.getElementById("billPrice");
let bill = document.getElementById("bill");
let container = document.getElementsByClassName("input-container")[0];
let pNmber = document.getElementById("numberOfPeople");
let person = document.getElementById("person");
let custom = document.getElementById("custom");
let amount = document.getElementsByClassName("result-amount")[0];
let total = document.getElementsByClassName("result-total")[0];
let restBtn = document.getElementsByClassName("button-rest")[0]
let tipBtn = document.querySelectorAll(".tip")

let tip = 0;
let money = 0;
let personCount = 0;


bill.addEventListener("input", setBillValue);
custom.addEventListener("input", setCustomValue);
person.addEventListener("input", personCountValue);

tipBtn.forEach(btn => {
  btn.addEventListener("click", tipAmount)
});



function validateValue(s) {
  var rgx = /^[0-9]*\.?[0-9]*$/;
  return s.match(rgx);
}


function setBillValue() { // bill input validation => it just takes a number

  if (bill.value.includes(",")) {
    bill.value = bill.value.replace(",", ".")
  }

  if (!validateValue(bill.value)) {
    bill.value = bill.value.substring(0, bill.value.length - 1);
    bill.classList.add("error");
    setTimeout(() => {
      bill.classList.remove("error");
    }, 1000)
  }

  if (isNaN(bill.value) === true) {
    console.log("error")
  } else {
    money = bill.value
  }
}


function setCustomValue() {  // custom tip input validation => it just takes a number
  if (custom.value.includes(",")) {
    custom.value = custom.value.replace(",", ".")
  }

  if (!validateValue(custom.value)) {
    custom.value = custom.value.substring(0, custom.value.length - 1);
    custom.classList.add("error")
    setTimeout(() => {
      custom.classList.remove("error");
    }, 1000)
  }


  if (isNaN(custom.value) === true) {
    console.log("error")
  } else {
    tip = custom.value
  }

  if (custom.value > 0) {
    tip = parseFloat(custom.value)
    tip = tip / 100
  }
}


function tipAmount(event) { // tip buttons event 
  if (custom.value == 0) {
    tip = parseFloat(event.target.innerHTML)
  }
  tip = tip / 100
}

function personCountValue() { // person count input validation => it just takes a number

  if (person.value.includes(",")) {
    person.value = person.value.replace(",", ".")
  }

  if (!validateValue(person.value)) {
    person.value = person.value.substring(0, person.value.length - 1);
    person.classList.add("error")
    setTimeout(() => {
      person.classList.remove("error");
    }, 500)
  }

  if (isNaN(person.value) === true) {
    console.log("error")
  } else {
    personCount = person.value
  }

}
restBtn.addEventListener("click", () => { // restart button click event claer values
  tip = 0;
  money = 0;
  personCount = 0;
  bill.value = "";
  custom.value = "";
  person.value = "";
  person.classList.remove("error")
  custom.classList.remove("error")
  bill.classList.remove("error")
})

function amountFunction(tip, money,) { // when the number is Integer dont show to zero after the value 
  if (Number.isInteger(tip * money)) {
    return (tip * money)
  } else {
    return (tip * money).toFixed(2)
  }
}

function totalFunction(tip, money, personCount) { // when the number is Integer dont show to zero after the value 
  if (Number.isInteger((tip * money) * personCount)) {
    return (tip * money) * personCount
  } else {
    return ((tip * money) * personCount).toFixed(2)
  }
}

setInterval(() => {
  amount.innerHTML = `$${amountFunction(tip, money)}`
  total.innerHTML = `$${totalFunction(tip, money, personCount)}`
}, 100)




