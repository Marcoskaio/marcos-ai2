const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 Token Hugging Face seguro via variável de ambiente
const API_KEY = process.env.HF_API_KEY || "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";

// Endpoint para receber mensagem do frontend
app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Mensagem não enviada" });

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: message }),
      }
    );

    const data = await response.json();
    const aiMessage =
      data[0]?.generated_text || data[0]?.output_text || data.generated_text || "❌ Não consegui gerar uma resposta.";

    res.json({ reply: aiMessage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao conectar com a IA" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
