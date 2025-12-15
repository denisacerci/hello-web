const form = document.getElementById("form");
const tabel = document.getElementById("tabel");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nume = document.getElementById("nume").value;
  const tel = document.getElementById("tel").value;

  const rand = tabel.insertRow();
  rand.insertCell(0).innerText = nume;
  rand.insertCell(1).innerText = tel;

  // buton ștergere
  const del = document.createElement("button");
  del.textContent = "Șterge";
  del.onclick = () => rand.remove();
  rand.insertCell(2).appendChild(del);

  form.reset();
});
