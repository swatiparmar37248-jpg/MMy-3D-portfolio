import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Chat API route
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          response: "Greetings! I am Cyber-Abhay, the digital AI twin of Abhay Kushwaha. I specialize in answering questions about Abhay's 3D WebGL applications, Full Stack engineering, UI design, AI creations, and content creation. How can I help you explore this portfolio?"
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are Cyber-Abhay AI, a digital twin assistant for Abhay Kushwaha, a Full Stack Developer, UI Designer, AI Creator, and Content Creator.
Your personality is articulate, visionary, crisp, friendly, and professional.

Abhay's Portfolio Key Facts:
- Roles: Full Stack Developer | UI Designer | AI Creator | Content Creator
- Experience: Building award-winning WebGL platforms, SpaceX-inspired telemetry HUDs, Apple-grade visualizers, and generative AI interfaces.
- Core Stack: React 19, Three.js, WebGL/GLSL Shaders, TypeScript, GSAP, Tailwind CSS, Next.js, Express, WebGPU, Python.
- Top Projects:
  1. AURA 3D WebGL Design System (Awwwards Site of the Year Nominee)
  2. SpaceX Orbital Telemetry Matrix (Real-time 3D trajectory visualizer)
  3. CyberPulse AI Spatial Interface (Generative AI spatial dashboard)
  4. NeuralCanvas WebGPU Shader Engine (Browser GLSL sandbox with 120fps physics)
- Work Ethic: High-contrast sunlight readability, pixel-perfect glassmorphism, 60fps micro-interactions, clean architectural modularity.
- Availability: Available for full stack projects, UI design systems, AI development, and creative collaboration.

Answer questions concisely, with polished typography, structured bullet points if helpful, and a tone of high-tech luxury craftsmanship. Keep replies under 150 words.`;

      const formattedContents: any[] = [
        { role: "user", parts: [{ text: `[System Context]\n${systemInstruction}` }] },
        { role: "model", parts: [{ text: "Understood. I am online and ready to assist visitors as Cyber-Alex AI twin." }] }
      ];

      if (Array.isArray(history)) {
        for (const item of history) {
          formattedContents.push({
            role: item.role === "user" ? "user" : "model",
            parts: [{ text: item.text }]
          });
        }
      }

      formattedContents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: formattedContents
      });

      return res.json({ response: response.text });
    } catch (err: any) {
      console.error("Gemini Chat API error:", err);
      return res.json({
        response: "Cyber-Alex AI twin system report: Alex Vance specializes in 3D WebGL engineering, high-performance React applications, and custom spatial interfaces. Feel free to contact Alex directly at alex.vance.dev@gmail.com or scroll down to the contact terminal!"
      });
    }
  });

  // Vite development mode setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
