window.onload = () => {
  const day = document.querySelector("[data-input='day']"),
    month = document.querySelector("[data-input='month']"),
    year = document.querySelector("[data-input='year']"),
    labels = document.querySelectorAll("[data-input-container] p"),
    error = document.querySelectorAll("[data-input-container] span"),
    spans = document.querySelectorAll("[data-result] span"),
    btn = document.querySelector("[data-submit-btn]");

  const date = new Date();
  let currnetDay = date.getDate(),
    currnetMonth = date.getMonth() + 1,
    currnetYear = date.getFullYear();

  const typeOfError = [
    "",
    "This field is required",
    "Must be a valid month",
    "Must be a valid year",
    "Must be a valid day",
    "Must be a valid date",
  ];

  const errorState = (numberOfError, typeOfDate, typeOfError, color) => {
    error[numberOfError].innerHTML = typeOfError;
    labels[numberOfError].style.color = color;
    typeOfDate.style.borderColor = color;
  };

  const isLeapYear = (day, month, year) => {
    month = month - 1;
    fullDate = new Date(year, month, day);
    if (day == fullDate.getDate() && month == fullDate.getMonth() && year == fullDate.getFullYear()) {
      return true;
    } else {
      return false;
    }
  };

  const substractAge = () => {
    let newYear = Math.abs(currnetYear - year.value);
    let newMonth = 0;
    if (currnetMonth >= month.value) {
      newMonth = currnetMonth - month.value;
    } else {
      newYear--;
      newMonth = 12 + currnetMonth - month.value;
    }

    let newDay = 0;
    if (currnetDay >= day.value) {
      newDay = currnetDay - day.value;
    } else {
      if (isLeapYear(day.value, month.value, year.value)) {
        newDay = 30 + currnetDay - day.value;
      } else {
        newDay = currnetDay - day.value;
      }

      if (newMonth < 0) {
        newMonth = 11;
        newYear--;
      }

      if (newMonth < currnetMonth) {
        newDay++;
      }
    }

    spans[0].innerHTML = newYear;
    spans[1].innerHTML = newMonth;
    spans[2].innerHTML = newDay;
  };

  const isDayCorrect = () => {
    if (day.value == "") {
      errorState(0, day, typeOfError[1], "#ff5757");
      return false;
    } else if (day.value <= 0 || day.value > 31) {
      errorState(0, day, typeOfError[2], "#ff5757");
      return false;
    } else if (isLeapYear(day.value, month.value, year.value) == false) {
      errorState(0, day, typeOfError[5], "#ff5757");
      return false;
    } else {
      errorState(0, day, typeOfError[0], "");
      return true;
    }
  };

  const isMonthCorrect = () => {
    if (month.value == "") {
      errorState(1, month, typeOfError[1], "#ff5757");
      return false;
    } else if (month.value <= 0 || month.value > 12) {
      errorState(1, month, typeOfError[3], "#ff5757");
      return false;
    } else if (isLeapYear(day.value, month.value, year.value) == false) {
      errorState(1, month, typeOfError[0], "#ff5757");
      return false;
    } else {
      errorState(1, month, typeOfError[0], "");
      return true;
    }
  };

  const isYearCorrect = () => {
    if (year.value == "") {
      errorState(2, year, typeOfError[1], "#ff5757");
      return false;
    } else if (year.value > currnetYear) {
      errorState(2, year, typeOfError[4], "#ff5757");
      return false;
    } else if (isLeapYear(day.value, month.value, year.value) == false) {
      errorState(2, year, typeOfError[0], "#ff5757");
      return false;
    } else if (year.value == currnetYear && month.value > currnetMonth) {
      errorState(1, month, typeOfError[3], "#ff5757");
      return false;
    } else if (
      year.value == currnetYear &&
      month.value == currnetMonth &&
      day.value > currnetDay
    ) {
      errorState(0, day, typeOfError[2], "#ff5757");
      return false;
    } else {
      errorState(2, year, typeOfError[0], "");
      return true;
    }
  };

  btn.addEventListener("click", () => {
    isDayCorrect();
    isMonthCorrect();
    isYearCorrect();
    if (isDayCorrect() && isMonthCorrect() && isYearCorrect()) {
      substractAge();
    }
  });
};
