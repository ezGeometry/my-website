const text = 'std::cout << "Hello!\\n";';
const container = document.getElementById("glitchText");

for (const ch of text) {
  const span = document.createElement("span");
  span.className = "char";
  span.textContent = ch === " " ? "\u00A0" : ch;
  container.appendChild(span);
}

const chars = [...document.querySelectorAll(".char")];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}

function resetChar(char) {
  char.style.transform = "";
  char.style.opacity = "";
  char.style.textShadow = "";
  char.style.filter = "";
  char.style.clipPath = "";
}

function glitchChar(char) {
  if (char.textContent.trim() === "") return;

  const x = rand(-1, 1);
  const y = rand(-1, 1);
  const redX = rand(-5, -1);
  const blueX = rand(1, 5);

  char.style.transform = `translate(${x}px, ${y}px)`;
  char.style.textShadow = `${redX}px 0 #ff4d4d, ${blueX}px 0 #40a9ff`;
  char.style.opacity = rand(0.65, 1);
  char.style.filter = Math.random() < 0.2 ? "blur(0.6px)" : "";

  if (Math.random() < 0.35) {
    const top = rand(0, 55);
    const bottom = rand(0, 55);
    char.style.clipPath = `inset(${top}% 0 ${bottom}% 0)`;
  }
}

function frame() {
  for (const char of chars) {
    resetChar(char);

    if (Math.random() < 0.28) {
      glitchChar(char);
    }
  }
}

setInterval(frame, 70);