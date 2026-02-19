const board = document.getElementById("board");
const s = 8;

for (let r = 0; r < s; r++) {
  for (let c = 0; c < s; c++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");

    if ((r + c) % 2 === 0) {
      cell.classList.add("white");
    } else {
      cell.classList.add("black");
    }

    cell.dataset.row = r;
    cell.dataset.col = c;

    cell.addEventListener("click", () => {
      highlight(r, c);
    });

    board.appendChild(cell);
  }
}

function highlight(r, c) {
  document.querySelectorAll(".cell").forEach(cell => {
    cell.classList.remove("diagonal");
  });

  for (let i = 0; i < s; i++) {
    let r1 = r - Math.min(r, c) + i;
    let c1 = c - Math.min(r, c) + i;

    if (r1 < s && c1 < s) {
      document.querySelector(
        `.cell[data-row="${r1}"][data-col="${c1}"]`
      ).classList.add("diagonal");
    }
    let r2 = r - Math.min(r, s - 1 - c) + i;
    let c2 = c + Math.min(r, s - 1 - c) - i;

    if (r2 < s && c2 >= 0 && c2 < s) {
      document.querySelector(
        `.cell[data-row="${r2}"][data-col="${c2}"]`
      ).classList.add("diagonal");
    }
  }
}
