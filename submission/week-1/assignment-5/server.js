import "dotenv/config";

import express from "express";
import { expenseAgent } from "./agent.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Basic health-check route.
app.get("/", (req, res) => {
  res.json({
    message: "AI Smart Expense Assistant API is running.",
  });
});

// Expense assistant endpoint.
app.post("/expenses/chat", async (req, res) => {
  const { prompt } = req.body || {};

  // Validate the incoming prompt.
  if (
    typeof prompt !== "string" ||
    prompt.trim() === ""
  ) {
    return res.status(400).json({
      error: "prompt must be a non-empty string.",
    });
  }

  try {
    const result = await expenseAgent.invoke({
      messages: [
        {
          role: "user",
          content: prompt.trim(),
        },
      ],
    });

    // Extract the final agent message.
    const finalMessage = result.messages?.at(-1);

    const response =
      typeof finalMessage?.content === "string"
        ? finalMessage.content
        : Array.isArray(finalMessage?.content)
          ? finalMessage.content
              .map((item) =>
                typeof item === "string"
                  ? item
                  : item.text || ""
              )
              .join("\n")
          : "";

    if (!response.trim()) {
      return res.status(502).json({
        error: "The AI agent returned an empty response.",
      });
    }

    return res.status(200).json({
      response: response.trim(),
    });

  } catch (error) {
    console.error(
      "Expense assistant failed:",
      error.message
    );

    return res.status(502).json({
      error: "Unable to process your request at this time.",
    });
  }
});

// Start the server.
app.listen(PORT, () => {
  console.log(
    `Server running at http://localhost:${PORT}`
  );
});