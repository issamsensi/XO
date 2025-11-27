let buttons = document.querySelectorAll(".btn");
let rs = document.querySelector(".result");

const wins = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function highlight(pattern, className) {
  pattern.forEach(i => {
    buttons[i].classList.add(className);
  });
}

function checkWin(player) {
  for (let pattern of wins) {
    if (pattern.every(i => buttons[i].textContent.trim() === player)) {
      return pattern;
    }
  }
  return null;
}

function botPlay() {
  let empty = [...buttons].filter(b => b.textContent.trim() === "");

  if (empty.length === 0) {
    rs.textContent = "Draw!";
    return;
  }

  let random = empty[Math.floor(Math.random() * empty.length)];
  random.textContent = "O";

  let winPattern = checkWin("O");
  if (winPattern) {
    highlight(winPattern, "lose");
    rs.textContent = "Computer Wins!";
  }
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    if (btn.textContent.trim() !== "" || rs.textContent !== "") return;

    btn.textContent = "X";

    let winPattern = checkWin("X");
    if (winPattern) {
      highlight(winPattern, "win");
      rs.textContent = "You Win!";
      return;
    }

    setTimeout(botPlay, 500);
  });
});