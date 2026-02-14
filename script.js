const header = document.querySelector(".header");

function randoms() {
  let hex="0123456789ABCDEF";
  let result = "";
  for(let i = 0; i < 2; i++) {
    result += hex[Math.floor(Math.random() * hex.length)];
  }
  return `#00${result}00`;
}

function changeColor() {
  header.style.backgroundColor = randoms();
}

let intervalId;
function startColor() {
  intervalId = setInterval(() => {
    changeColor();
  }, 1000);
}

function stopColor() {
  clearInterval(intervalId);
}
