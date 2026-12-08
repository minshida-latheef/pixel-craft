const canvas = document.getElementById("canvas");
const colorPicker = document.getElementById("color-picker");
const eraserBtn = document.getElementById("eraser-btn");
const gridBtn = document.getElementById("grid-btn");
const clearBtn = document.getElementById("clear-btn");

const GRID_SIZE = 16;
const DEFAULT_BG = "#0f172a";
let isDrawing = false;
let isEraser = false;

function buildCanvas() {
  canvas.innerHTML = "";
  for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
    const pixel = document.createElement("div");
    pixel.classList.add("pixel");

    pixel.addEventListener("mousedown", () => {
      isDrawing = true;
      paintPixel(pixel);
    });

    pixel.addEventListener("mouseover", () => {
      if (isDrawing) paintPixel(pixel);
    });

    canvas.appendChild(pixel);
  }
}

function paintPixel(pixel) {
  pixel.style.backgroundColor = isEraser ? DEFAULT_BG : colorPicker.value;
}

window.addEventListener("mouseup", () => {
  isDrawing = false;
});

colorPicker.addEventListener("input", () => {
  isEraser = false;
  eraserBtn.classList.remove("active");
});

eraserBtn.addEventListener("click", () => {
  isEraser = !isEraser;
  eraserBtn.classList.toggle("active", isEraser);
});

gridBtn.addEventListener("click", () => {
  canvas.classList.toggle("show-grid");
  gridBtn.classList.toggle("active");
});

clearBtn.addEventListener("click", () => {
  document.querySelectorAll(".pixel").forEach((pixel) => {
    pixel.style.backgroundColor = DEFAULT_BG;
  });
});

buildCanvas();
