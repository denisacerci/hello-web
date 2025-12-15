import express from "express";

const app = express();
const PORT = 3000;


app.use(express.json());


app.get("/", (req, res) => {
  res.send("Server funcționează corect ✅");
});


const users = [
  { id: 1, nume: "Alex", oras: "București" },
  { id: 2, nume: "Mara", oras: "Cluj" },
  { id: 3, nume: "Tudor", oras: "Iași" }
];


app.get("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ eroare: "Utilizatorul nu există ❌" });
  }

  res.json({
    mesaj: "Utilizator găsit ✅",
    data: user
  });
});

app.listen(PORT, () => {
  console.log(`Server pornit: http://localhost:${PORT}`);
});
