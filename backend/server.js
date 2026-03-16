const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

app.post("/greet", (req, res) => {
  const name = req.body.name;
  res.json({ message: "Hi " + name });
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});