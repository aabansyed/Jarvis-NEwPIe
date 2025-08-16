import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config(); // Loads REPLICATE_API_TOKEN from .env file

const app = express();
app.use(express.json());

app.post("/generate", async (req, res) => {
  const prompt = req.body.prompt;

  const response = await fetch("https://api.replicate.com/v1/predictions", {
    method: "POST",
    headers: {
      "Authorization": `Token ${process.env.REPLICATE_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      version: "your-model-version-id",
      input: { prompt }
    }),
  });

  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log("Server running on port 3000"));
