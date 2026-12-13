const btn = document.querySelector("button");

const move = () => {
  let one = Math.floor(Math.random() * 100);
  let two = Math.floor(Math.random() * 100);

  btn.style.cssText = `
  --top-: ${one}%;
  --left-: ${two}%;

  `



  console.log();
  console.log();
};


const win = () => {
  console.log("انت انسان")
}

btn.addEventListener("mouseenter", move);
btn.addEventListener("click", win)

console.log();
