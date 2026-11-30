/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  app.set("trust proxy", 2);
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/dinosaur-data", async (req, res): Promise<any> => {
    try {
      const { query } = req.body || {};
      if (!query || typeof query !== "string") {
        return res.status(400).json({ error: "Missing query parameter." });
      }

      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error: "API key is not configured. Please add your GEMINI_API_KEY in Settings > Secrets.",
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const promptConfig = {
        contents: {
          parts: [
            {
              text: `Act as a highly accurate paleontological database. Provide detailed scientific information for the dinosaur or prehistoric creature: "${query}". Include its taxonomy, a comprehensive scientific summary, specific metadata (diet, threat level, etc.), and all major known fossil sites where it has been discovered (must be factually true, with a minimum of 5 sites). For each site, include highly specific geographic coordinates, geological context, inventory of features (skulls, footprints, etc.), and stats.`,
            },
          ],
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "The formalized taxon name." },
              summary: { type: Type.STRING, description: "A detailed scientific summary of the creature." },
              metadata: {
                type: Type.OBJECT,
                properties: {
                  threatLevel: { type: Type.STRING },
                  threatScore: { type: Type.INTEGER, description: "1-5 scale" },
                  diet: { type: Type.STRING },
                  packBehavior: { type: Type.STRING },
                  integument: { type: Type.STRING },
                  flight: { type: Type.STRING },
                  osteologicalCompleteness: { type: Type.INTEGER, description: "0-100 percentage" },
                },
                required: [
                  "threatLevel",
                  "threatScore",
                  "diet",
                  "packBehavior",
                  "integument",
                  "flight",
                  "osteologicalCompleteness",
                ],
              },
              sites: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Name of the fossil site or formation" },
                    coordinates: {
                      type: Type.OBJECT,
                      properties: {
                        lat: { type: Type.NUMBER },
                        lng: { type: Type.NUMBER },
                      },
                      required: ["lat", "lng"],
                    },
                    geologicalContext: {
                      type: Type.OBJECT,
                      properties: {
                        era: { type: Type.STRING },
                        period: { type: Type.STRING },
                        climate: { type: Type.STRING },
                        age: { type: Type.STRING },
                      },
                      required: ["era", "period", "climate", "age"],
                    },
                    inventory: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          description: { type: Type.STRING },
                          category: {
                            type: Type.STRING,
                            enum: ["skull", "skeleton", "footprint", "environment"],
                          },
                        },
                        required: ["name", "description", "category"],
                      },
                    },
                    stats: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          label: { type: Type.STRING },
                          value: { type: Type.STRING },
                          subtext: { type: Type.STRING },
                          iconType: {
                            type: Type.STRING,
                            enum: ["era", "geology", "discovery", "status"],
                          },
                        },
                        required: ["label", "value", "subtext", "iconType"],
                      },
                    },
                  },
                  required: ["name", "coordinates", "geologicalContext", "inventory", "stats"],
                },
              },
            },
            required: ["name", "summary", "metadata", "sites"],
          },
        },
      };

      let response;
      try {
        response = await ai.models.generateContent({
          model: "models/gemini-3.8-flash",
          ...promptConfig,
        });
      } catch (err) {
        console.warn("models/gemini-3.8-flash attempt failed, falling back to gemini-2.5-flash:", err);
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          ...promptConfig,
        });
      }

      const resultText = response.text;
      if (resultText) {
        const parsed = JSON.parse(resultText);
        return res.json({ data: parsed });
      }
      return res.json({ data: null });
    } catch (error: any) {
      console.error("[Backend] Error generating dinosaur data:", error);
      return res.status(500).json({ error: error.message || "Failed to generate dinosaur data." });
    }
  });

  app.post("/api/taxa-blueprint", async (req, res): Promise<any> => {
    try {
      const { taxaName } = req.body || {};
      if (!taxaName || typeof taxaName !== "string") {
        return res.status(400).json({ error: "Missing taxaName parameter." });
      }

      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error: "API key is not configured. Please add your GEMINI_API_KEY in Settings > Secrets.",
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      let response;
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.1-flash-lite-image",
          contents: {
            parts: [
              {
                text: `A highly accurate, scientifically-detailed photorealistic depiction of a single ${taxaName}, shown in full-body profile. The dinosaur exhibits realistic, anatomically correct skin textures, scales, and natural organic colorations based on modern paleontological reconstructions. Set against a completely plain, solid white #ffffff background with no textures, shadows, or environment. No text, labels, or scale figures.`,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: "1:1",
            },
          },
        });
      } catch (err) {
        console.warn("gemini-3.1-flash-lite-image failed, falling back to gemini-2.5-flash-image:", err);
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash-image",
          contents: {
            parts: [
              {
                text: `A highly accurate, scientifically-detailed photorealistic depiction of a single ${taxaName}, shown in full-body profile. The dinosaur exhibits realistic, anatomically correct skin textures, scales, and natural organic colorations based on modern paleontological reconstructions. Set against a completely plain, solid white #ffffff background with no textures, shadows, or environment. No text, labels, or scale figures.`,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: "1:1",
            },
          },
        });
      }

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const mimeType = part.inlineData.mimeType || "image/png";
          const base64Data = `data:${mimeType};base64,${part.inlineData.data}`;
          return res.json({ url: base64Data });
        }
      }
      return res.json({ url: null });
    } catch (error: any) {
      console.error("[Backend] Error generating taxa blueprint:", error);
      return res.status(500).json({ error: error.message || "Failed to generate taxa blueprint." });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(["/server.cjs", "/server.cjs.map"], (_req: any, res: any) => res.status(404).end());
    app.use(express.static(distPath));
    app.use((_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Backend] Server running on http://localhost:${PORT}`);
  });
}

startServer();
