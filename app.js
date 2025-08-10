const container = document.querySelector(".container");
const randomR = Math.floor(Math.random() * 256);
const randomG = Math.floor(Math.random() * 256);
const randomB = Math.floor(Math.random() * 256);
let size = 16;

makeGrid(size);

function makeGrid(size) {
  for (let i = 0; i < size; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    row.classList.add("square");

    for (let j = 0; j < size; j++) {
      const pixel = document.createElement("div");
      pixel.classList.add("square");
      row.appendChild(pixel);
    }

    container.appendChild(row);
  }
}

const squares = document.querySelectorAll(".square");
const clearBtn = document.querySelector(".clear");
const defaultBtn = document.querySelector(".default");
const rainbowBtn = document.querySelector(".random");

clearBtn.addEventListener("click", () => {
  squares.forEach((s) => (s.style = "background: coral;"));
});

rainbowBtn.addEventListener("click", () => {
  squares.forEach((s) =>
    s.addEventListener("mouseover", (e) => {
      e.target.style = `background: rgb(${randomR}, ${randomG}, ${randomB})`;
    })
  );
});

defaultBtn.addEventListener("click", () => {
  squares.forEach((s) =>
    s.addEventListener("mouseover", (e) => {
      e.target.style = "background: green; ";
    })
  );
});
