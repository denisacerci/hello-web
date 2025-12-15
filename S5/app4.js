const form = document.getElementById("form");
const rezultat = document.getElementById("rezultat");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("idInput").value;

  const res = await fetch(`http://localhost:3000/user/${id}`);
  const data = await res.json();

  rezultat.innerHTML = `
    <p><strong>Răspuns server:</strong></p>
    <pre>${JSON.stringify(data, null, 2)}</pre>
  `;
});

