const colors = [
  "linear-gradient(120deg, #ff8a00, #e52e71)",
  "linear-gradient(120deg, #24c6dc, #514a9d)",
  "linear-gradient(120deg, #00b09b, #96c93d)",
  "linear-gradient(120deg, #8e2de2, #4a00e0)"
];

document.getElementById("vibeButton").addEventListener("click", () => {
  const random = Math.floor(Math.random() * colors.length);
  document.body.style.background = colors[random];
});