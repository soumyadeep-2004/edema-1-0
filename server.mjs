import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 API key from environment variable
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/ai", async (req, res) => {
  const { prompt } = req.body;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are EDEMA, a calm, precise personal AI assistant. Respond concisely and clearly."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.4
    });

    const text =
      completion.choices[0]?.message?.content ??
      "I could not generate a response.";

    res.json({ text });

  } catch (err) {
  if (err.code === "insufficient_quota") {
    res.json({
      text: "AI core is temporarily offline due to quota limits."
    });
  } else {
    res.json({
      text: "AI core encountered an unexpected error."
    });
  }

  }
});

app.listen(3000, () => {
  console.log("EDEMA AI CORE running on port 3000 (OpenAI)");
});
