import express from "express";

const app = express();

app.post("/login", (req, res) => {
  res.json({
    message: "Login Path",
  });
});

app.listen(5000, () => console.log("Servr is running on", 5000));
