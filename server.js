import express from "express";

const app = express();

app.post("/login", (req, res) => {
  res.json({
    message: "Login done",
  });
});

app.post("/register", (req, res) => {
  res.json({
    message: "register done",
  });
});

app.post("/logout", (req, res) => {
  res.json({
    message: "logout done",
  });
});

<<<<<<< HEAD

console.log("BOSS SO MUCH")
=======
console.log("Sun")

>>>>>>> dev
app.listen(5000, () => console.log("Servr is running on", 5000));
