
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { runTravelAgents } = require("./agents");

const app = express();

app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.json({
    message: "MUSAFIR Backend is running!"
  });
});

// Gemini AI Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required."
      });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are MUSAFIR AI, a helpful AI travel assistant.
Give practical travel suggestions, itineraries, budget estimates,
local attractions and travel tips.

User: ${message}`
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log("Gemini error:", data);

      return res.status(response.status).json({
        error: "Gemini API failed",
        details: data
      });
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("") || "No reply generated.";

    res.json({ reply });

  } catch (error) {
    console.error("Chat error:", error);

    res.status(500).json({
      error: "Internal server error",
      details: error.message
    });
  }
});

// MUSAFIR Agentic AI Trip Planner
app.post("/api/plan-trip", async (req, res) => {
  try {
    const {
      destination,
      days,
      travellers,
      budget,
      interests
    } = req.body;

    if (!destination || !days || !travellers || !budget) {
      return res.status(400).json({
        error: "Destination, days, travellers and budget are required."
      });
    }

    console.log("MUSAFIR AI Agents started...");

    const result = await runTravelAgents({
      destination,
      days,
      travellers,
      budget,
      interests: interests || "General sightseeing"
    });

    res.json(result);

  } catch (error) {
    console.error("Agent error:", error);

    res.status(500).json({
      error: "AI agents could not complete the trip plan.",
      details: error.message
    });
  }
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Start server
const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`MUSAFIR Backend running at http://localhost:${PORT}`);
});
