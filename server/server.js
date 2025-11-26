import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

app.post("/api/data", (req, res) => {
  const { name } = req.body;
  res.json({ received: true, name });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
