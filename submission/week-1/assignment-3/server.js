
import express from "express";
import dotenv from "dotenv";
import { careerAgent } from "./agent.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "AI Career Research Assistant API is running.",
  });
});

app.post("/career/analyze", async (req, res) => {
  const {
    targetRole,
    currentSkills,
    experienceLevel,
    location,
  } = req.body || {};

  if (
    typeof targetRole !== "string" ||
    targetRole.trim() === ""
  ) {
    return res.status(400).json({
      error: "targetRole must be a non-empty string.",
    });
  }

  if (
    !Array.isArray(currentSkills) ||
    !currentSkills.every((skill) => typeof skill === "string")
  ) {
    return res.status(400).json({
      error: "currentSkills must be an array of strings.",
    });
  }

  if (
    typeof experienceLevel !== "string" ||
    experienceLevel.trim() === ""
  ) {
    return res.status(400).json({
      error: "experienceLevel must be a non-empty string.",
    });
  }

  if (
    typeof location !== "string" ||
    location.trim() === ""
  ) {
    return res.status(400).json({
      error: "location must be a non-empty string.",
    });
  }

  const userMessage = `
Research the current job market for the following profile.

Target role: ${targetRole.trim()}
Existing skills: ${
    currentSkills.length > 0
      ? currentSkills.map((skill) => skill.trim()).join(", ")
      : "No existing skills listed. Treat the candidate as a beginner."
  }
Experience level: ${experienceLevel.trim()}
Target location: ${location.trim()}

Research current requirements using your search tool.

Compare the retrieved evidence with the student's profile.
Prioritize realistic skill gaps and prepare a four-week learning
roadmap with project recommendations.

Include relevant source URLs from actual search results.
Disclose limitations if your research evidence is insufficient.
`;

  try {
    const result = await careerAgent.invoke({
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const lastMessage = result.messages?.at(-1);

    const response =
      typeof lastMessage?.content === "string"
        ? lastMessage.content
        : Array.isArray(lastMessage?.content)
          ? lastMessage.content
              .map((item) =>
                typeof item === "string" ? item : item.text || ""
              )
              .join("\n")
          : "";

    if (!response.trim()) {
      return res.status(502).json({
        error: "The agent returned an empty response.",
      });
    }

    return res.status(200).json({
      response: response.trim(),
    });
  } catch (error) {
    console.error("Career agent failed:", error.message);

    return res.status(502).json({
      error: "Unable to complete career research at this time.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
