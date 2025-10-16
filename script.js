const faces = [
  "https://i.imgur.com/VzX0Ho7.png",
  "https://i.imgur.com/ZksnRGH.png",
  "https://i.imgur.com/Hef4Syb.png",
  "https://i.imgur.com/xC6vDQk.png"
];

const accessories = [
  "https://i.imgur.com/f21i1Xh.png",
  "https://i.imgur.com/WTRFa9f.png",
  "https://i.imgur.com/IeQk6ml.png",
  "https://i.imgur.com/m0XkLUG.png"
];

const backgrounds = [
  "linear-gradient(to bottom, #2e1a08, #130901)",
  "linear-gradient(to bottom, #1a1a40, #070720)",
  "linear-gradient(to bottom, #41210a, #1f0c03)",
  "linear-gradient(to bottom, #3e2620, #100604)"
];

const pumpkinFace = document.getElementById("pumpkin-face");
const pumpkinAccessory = document.getElementById("pumpkin-accessory");
const pumpkinBase = document.getElementById("pumpkin-base");
const colorPicker = document.getElementById("colorPicker");

const faceOptions = document.getElementById("faceOptions");
const accessoryOptions = document.getElementById("accessoryOptions");
const backgroundOptions = document.getElementById("backgroundOptions");
const randomBtn = document.getElementById("randomBtn");
const downloadBtn = document.getElementById("downloadBtn");

// 🧡 Populate options
faces.forEach((face, i) => {
  const opt = document.createElement("div");
  opt.classList.add("option");
  opt.style.backgroundImage = `url(${face})`;
  opt.style.backgroundSize = "cover";
  opt.onclick = () => setFace(i);
  faceOptions.appendChild(opt);
});

accessories.forEach((acc, i) => {
  const opt = document.createElement("div");
  opt.classList.add("option");
  opt.style.backgroundImage = `url(${acc})`;
  opt.style.backgroundSize = "cover";
  opt.onclick = () => setAccessory(i);
  accessoryOptions.appendChild(opt);
});

backgrounds.forEach((bg, i) => {
  const opt = document.createElement("div");
  opt.classList.add("option");
  opt.style.background = bg;
  opt.onclick = () => setBackground(i);
  backgroundOptions.appendChild(opt);
});

// 🍁 Leaf generator
const leafContainer = document.querySelector(".leaves-bg");
const leafEmojis = ["🍁", "🍂", "🍃"];
for (let i = 0; i < 20; i++) {
  const leaf = document.createElement("div");
  leaf.classList.add("leaf");
  leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
  leaf.style.left = Math.random() * 100 + "vw";
  leaf.style.animationDuration = 5 + Math.random() * 5 + "s";
  leaf.style.fontSize = 20 + Math.random() * 15 + "px";
  leafContainer.appendChild(leaf);
}

// 🎃 Functions
function setFace(index) {
  pumpkinFace.src = faces[index];
  savePumpkin();
}

function setAccessory(index) {
  pumpkinAccessory.src = accessories[index];
  savePumpkin();
}

function setBackground(index) {
  document.body.style.background = backgrounds[index];
  savePumpkin();
}

colorPicker.addEventListener("input", () => {
  pumpkinBase.style.filter = `hue-rotate(${Math.random() * 360}deg) saturate(1.2) brightness(1.1)`;
  pumpkinBase.style.mixBlendMode = "overlay";
  pumpkinBase.style.backgroundColor = colorPicker.value;
  savePumpkin();
});

// 🎲 Randomize
randomBtn.addEventListener("click", () => {
  setFace(Math.floor(Math.random() * faces.length));
  setAccessory(Math.floor(Math.random() * accessories.length));
  setBackground(Math.floor(Math.random() * backgrounds.length));
});

// 💾 Download
downloadBtn.addEventListener("click", () => {
  html2canvas(document.querySelector(".pumpkin")).then(canvas => {
    const link = document.createElement("a");
    link.download = "MyPumpkin.png";
    link.href = canvas.toDataURL();
    link.click();
  });
});

// 🧠 Save & Load from Local Storage
function savePumpkin() {
  const pumpkinData = {
    face: pumpkinFace.src,
    accessory: pumpkinAccessory.src,
    color: colorPicker.value,
  };
  localStorage.setItem("pumpkinData", JSON.stringify(pumpkinData));
}

function loadPumpkin() {
  const data = JSON.parse(localStorage.getItem("pumpkinData"));
  if (data) {
    pumpkinFace.src = data.face;
    pumpkinAccessory.src = data.accessory;
    colorPicker.value = data.color;
  }
}
loadPumpkin();
