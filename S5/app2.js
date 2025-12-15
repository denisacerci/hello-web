const btn = document.getElementById("btn");
const log = document.getElementById("log");


const customEvent = new CustomEvent("butonApasat", {
  detail: { ora: new Date().toLocaleTimeString() }
});


btn.addEventListener("click", () => {
  log.innerText = "Ai apăsat butonul!";
  btn.dispatchEvent(customEvent);
});


btn.addEventListener("butonApasat", (e) => {
  const mesaj = `Eveniment custom la ora: ${e.detail.ora}`;
  console.log(mesaj);
});
