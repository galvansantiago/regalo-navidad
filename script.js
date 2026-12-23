// Personaliza aquí el nombre, los textos y el orden de las fotografías.
const photos = [
  "fotos/foto-01.jpeg", "fotos/foto-02.jpeg", "fotos/foto-03.jpeg",
  "fotos/foto-04.jpeg", "fotos/foto-05.jpeg", "fotos/foto-06.jpeg",
  "fotos/foto-07.jpeg", "fotos/foto-08.jpeg", "fotos/foto-09.jpeg",
  "fotos/foto-10.jpeg"
];

const welcome = document.getElementById("welcome");
const content = document.getElementById("content");
document.getElementById("openSurprise").addEventListener("click", () => {
  welcome.classList.add("hidden");
  content.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
});

const tree = document.getElementById("treePhotos");
// Las diez fotos se organizan en filas cada vez más anchas, como un arbolito.
const rows = [1, 2, 3, 4];
let cursor = 0;
rows.forEach((count, rowIndex) => {
  const row = document.createElement("div");
  row.className = "photo-row";
  for (let i = 0; i < count; i++) {
    const src = photos[cursor++];
    const card = document.createElement("button");
    card.className = "photo-card";
    card.type = "button";
    card.style.setProperty("--tilt", `${(i % 2 ? 1 : -1) * (2 + rowIndex)}deg`);
    card.setAttribute("aria-label", `Ampliar fotografía ${cursor}`);
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Un recuerdo bonito";
    card.appendChild(img);
    card.addEventListener("click", () => openPhoto(src));
    row.appendChild(card);
  }
  tree.appendChild(row);
});

const modal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");
function openPhoto(src) {
  modalImage.src = src;
  modal.classList.remove("hidden");
}
function closePhoto() {
  modal.classList.add("hidden");
  modalImage.src = "";
}
document.getElementById("closeModal").addEventListener("click", closePhoto);
modal.addEventListener("click", (event) => { if (event.target === modal) closePhoto(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closePhoto(); });

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
function openLetter() {
  envelope.classList.add("open");
  letter.classList.remove("hidden");
  letter.scrollIntoView({behavior:"smooth", block:"center"});
}
envelope.addEventListener("click", openLetter);
envelope.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openLetter(); }
});

document.getElementById("giftButton").addEventListener("click", () => {
  document.getElementById("giftMessage").classList.remove("hidden");
  document.getElementById("giftButton").classList.add("hidden");
});
