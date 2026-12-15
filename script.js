// MENU
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// CARROUSEL
const track = document.getElementById("carouselTrack");
const dotsBox = document.getElementById("dots");
const total = track.children.length;
let index = 0;
let timer;

for (let i = 0; i < total; i++) {
  const d = document.createElement("button");
  d.setAttribute("aria-label", "Image " + (i + 1));
  d.addEventListener("click", () => { go(i); restart(); });
  dotsBox.appendChild(d);
}

function go(i) {
  index = (i + total) % total;
  track.style.transform = `translateX(-${index * 100}%)`;
  [...dotsBox.children].forEach((d, n) => d.classList.toggle("active", n === index));
}
function restart() {
  clearInterval(timer);
  timer = setInterval(() => go(index + 1), 5000);
}

document.getElementById("nextBtn").addEventListener("click", () => { go(index + 1); restart(); });
document.getElementById("prevBtn").addEventListener("click", () => { go(index - 1); restart(); });

go(0);
restart();