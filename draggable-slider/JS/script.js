//* selecting elements start
const tabsBox = document.querySelector(".tabs-box"),
  arroIcons = document.querySelectorAll(".icon p"),
  allTabs = document.querySelectorAll(".tab");

let isDraging = false;
//! selecting elements end

//* selecting elements start
const handelicons = () => {
  //todo this function hides and showes the scrolling buttons
  let scrollVAl = Math.round(tabsBox.scrollLeft); //todo round the values to scroll by mouse
  let maxScrollWidth = tabsBox.scrollWidth - tabsBox.clientWidth; //todo doing this calclation will give us the max scroll width
  arroIcons[0].parentElement.style.display = scrollVAl > 0 ? "flex" : "none";
  arroIcons[1].parentElement.style.display =
    maxScrollWidth > scrollVAl ? "flex" : "none";
};

//* declering function  start
const dragging = (e) => {
  //todo if not press mouse button it will not scroll and if mouse clicked while scrolling it will works
  if (!isDraging) return;
  tabsBox.classList.add("dragging");
  tabsBox.scrollLeft -= e.movementX; //todo *not sure about it*
};

arroIcons.forEach((icon) => {
  icon.addEventListener("click", () => {
    tabsBox.scrollLeft += icon.id === "left" ? -350 : 350; //todo if left button pressed scroll 350 to left and the opposet
    setTimeout(() => {
      //todo calling the function after 50ms of clicking the button
      handelicons();
    }, 50);
  });
});

allTabs.forEach((tab) => {
  //todo its to add active class to the clicked element and removing the others
  tab.addEventListener("click", () => {
    tabsBox.querySelector(".active").classList.remove("active"); //todo removes the active class from tabs box children
    tab.classList.add("active");
  });
});

const stopDragging = () => {
  //todo if you stop clicking the mouse button it will stop scrolling
  isDraging = false; //todo this value for the function to stop the scroll
  tabsBox.classList.remove("dragging"); //todo and remobing dragging class
  handelicons();
};
//! declering function  end

//* declering events  start
tabsBox.addEventListener("mousemove", dragging);
tabsBox.addEventListener("mousedown", () => {
  isDraging = true;
});
document.addEventListener("mouseup", stopDragging);
//! declering events  end
