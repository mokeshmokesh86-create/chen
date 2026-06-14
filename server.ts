import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

import { INITIAL_FAN_MESSAGES, NEWS_ARTICLES, MATCHES, MERCHANDISE_ITEMS } from "./src/data";
import { FanMessage } from "./src/types";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory live state for shared fan zone
  let liveFanMessages: FanMessage[] = [...INITIAL_FAN_MESSAGES];
  let liveMatches = [...MATCHES];

  // API Route - News Articles
  app.get("/api/news", (req, res) => {
    res.json(NEWS_ARTICLES);
  });

  // API Route - Matches List
  app.get("/api/matches", (req, res) => {
    res.json(liveMatches);
  });

  // API Route - Store Merchandise Items
  app.get("/api/store", (req, res) => {
    res.json(MERCHANDISE_ITEMS);
  });

  // API Route - Fan Posts
  app.get("/api/fan-posts", (req, res) => {
    res.json(liveFanMessages);
  });

  // API Route - Add Fan Post
  app.post("/api/fan-posts", (req, res) => {
    const { name, message, hasWhistle } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: "Name and message are required" });
    }

    const newPost: FanMessage = {
      id: `fan-${Date.now()}`,
      name: String(name).trim().slice(0, 50),
      message: String(message).trim().slice(0, 500),
      timestamp: "Just now",
      likes: 0,
      hasWhistle: !!hasWhistle
    };

    liveFanMessages = [newPost, ...liveFanMessages];
    res.status(201).json(newPost);
  });

  // API Route - Like Fan Post
  app.post("/api/fan-posts/:id/like", (req, res) => {
    const { id } = req.params;
    const post = liveFanMessages.find(m => m.id === id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    post.likes += 1;
    res.json(post);
  });

  // API Route - AI Custom Fan Chant Generator using Gemini (gemini-3.5-flash)
  app.post("/api/generate-chant", async (req, res) => {
    try {
      const { player, keyTopic } = req.body;
      const key = process.env.GEMINI_API_KEY;

      if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
        return res.status(400).json({
          error: "Gemini API Key is not configured yet. Please configure it in your Settings > Secrets panel on AI Studio."
        });
      }

      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      const playerName = player ? String(player).trim() : "Chennai Super Kings";
      const topic = keyTopic ? String(keyTopic).trim() : "unbeatable passion";

      const prompt = `Write an energetic, rhythmic Chennai Super Kings stadium cheer chant. 
Focus on player: "${playerName}" and theme/vibe: "${topic}". 
The chant should include catchy, punchy lines suitable for a cricket stadium crowd. 
Include expressions like "Whistle Podu!", "Yellove!", or "Super Kings!". 
Keep it compact (4-6 short lines), high energy, and rhythmic. 
Mix a little local Tamil slang flavor if appropriate (like "Ketta paya sir intha Lion" or "Podu whistle podu") but keep it readable. 
Do not use markdown formatting like asterisks, bullet points, or hashtags. Return just the raw chant text lines.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.85,
        }
      });

      const chant = response.text || "Yellove in our veins, Super Kings in our hearts!\nWhistle Podu, let the rhythm start!";
      res.json({ chant: chant.trim() });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate chant via Gemini API" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
