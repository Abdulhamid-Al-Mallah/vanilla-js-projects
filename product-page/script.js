const bars = document.querySelector("header [data-bars]"),
  list = document.querySelector("nav [data-list]"),
  buttons = document.querySelectorAll("section [data-buttons] button"),
  img = document.querySelector("[data-main-img]"),
  minusPlusBtns = document.querySelectorAll("[data-minus-plus-btns] button"),
  productNum = document.querySelector("[data-minus-plus-btns] p"),
  bigImg = document.querySelector("[data-big-img] img"),
  blurWrap = document.querySelector("[data-blur-wrap]"),
  blurOutBtn = document.querySelector("[data-blur-wrap] button");

//! ==============================================
console.log();

//* functions start ==============================================

const showLinks = () => {
  list.classList.toggle("show");
};

const getUrl = (e) => {
  let target = e.target;
  let style = getComputedStyle(target);
  let url = style.backgroundImage;
  url = url.replace('url("', "").replace('")', "");

  img.src = url;
};

const productCount = (e) => {
  let target = e.target;
  let parent = target.parentElement;
  let num = Number(productNum.innerHTML);

  switch (parent.getAttribute("data-in")) {
    case "minus":
      if (num <= 0) return;
      num--;
      break;
    case "plus":
      num++;
      break;
  }
  productNum.innerHTML = num;
};

const showImg = (e) => {
  let target = e.target,
    src = target.src,
    imgBox = bigImg.parentElement,
    tagName = target.tagName;

  if (tagName === "IMG") {
    imgBox.style.display = "block";
    blurWrap.style.display = "block";
    bigImg.src = src;
  }
};

const blurOut = () => {
  let imgBox = bigImg.parentElement;
  imgBox.style.display = "none";
  blurWrap.style.display = "none";
};

//! function end ==============================================

//* events start ==============================================
bars.addEventListener("click", showLinks);

buttons.forEach((btn) => {
  btn.addEventListener("click", getUrl);
});

minusPlusBtns.forEach((btn) => {
  btn.addEventListener("click", productCount);
});

document.addEventListener("dblclick", showImg);
blurOutBtn.addEventListener("click", blurOut);

//! events end ==============================================
