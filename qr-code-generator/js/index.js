let imgBox = document.getElementById("img-box");
let qrText = document.getElementById("qr-text");
let img = document.getElementById("img");
let button = document.getElementById("button");

function generateQR() {
  img.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value
}

button.onclick = () => {
  if (qrText.value.length > 0) {
    generateQR()
  } else {
    qrText.classList.add("error")
    img.src = ""
    setTimeout(() => {
      qrText.classList.remove("error");
    }, 1000)
  }
}










//  if (success() == true) {
//   celebrate()
// } else {
//   tryAgain()
// }















