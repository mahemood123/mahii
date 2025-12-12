let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (!started) {
    started = true;
    levelUp();
  }
});

function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;

  let randomIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randomIdx];
  gameSeq.push(randColor);

  let i = 0;
  let interval = setInterval(() => {
    let color = gameSeq[i];
    let btn = document.querySelector(`.${color}`);
    btnFlash(btn);
    i++;
    if (i >= gameSeq.length) {
      clearInterval(interval);
    }
  }, 600);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerText = "Game Over! Press any key to restart";
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
  }
}

function btnPress() {
  let btn = this;
  let userColor = btn.classList[1];
  userSeq.push(userColor);

  userFlash(btn);
  checkAns(userSeq.length - 1);
}

let altBtns = document.querySelectorAll(".btn");
for (let btn of altBtns) {
  btn.addEventListener("click", btnPress);
}