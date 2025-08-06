
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const TILE_SIZE = 64;
const GRID_SIZE = 8;
let moves = 0;
let budget = 1000;
let grid = [];
let placing = true;

function initGrid() {
  grid = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    let row = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      row.push({ type: "empty" });
    }
    grid.push(row);
  }
  grid[0][0].type = "origin";
  grid[7][7].type = "destination";
  grid[3][3].type = "asteroid";
  grid[4][4].type = "asteroid";
}

function drawGrid() {
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const tile = grid[y][x];
      switch (tile.type) {
        case "origin": ctx.fillStyle = "blue"; break;
        case "destination": ctx.fillStyle = "green"; break;
        case "conveyor": ctx.fillStyle = "lime"; break;
        case "asteroid": ctx.fillStyle = "gray"; break;
        default: ctx.fillStyle = "black"; break;
      }
      ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = "lime";
      ctx.strokeRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    }
  }
}

canvas.addEventListener("click", function(event) {
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((event.clientX - rect.left) / TILE_SIZE);
  const y = Math.floor((event.clientY - rect.top) / TILE_SIZE);
  const tile = grid[y][x];
  if (tile.type === "empty") {
    grid[y][x].type = "conveyor";
    moves++;
    budget -= 50;
    document.getElementById("moves").textContent = moves;
    document.getElementById("budget").textContent = budget;
    drawGrid();
    checkWin();
  }
});

function checkWin() {
  if (grid[7][7].type === "conveyor") {
    alert("Cargo Delivered! You win!");
    placing = false;
  } else if (budget <= 0) {
    alert("Budget exhausted. Try again!");
    placing = false;
  }
}

function resetGame() {
  moves = 0;
  budget = 1000;
  document.getElementById("moves").textContent = moves;
  document.getElementById("budget").textContent = budget;
  initGrid();
  drawGrid();
}

initGrid();
drawGrid();
