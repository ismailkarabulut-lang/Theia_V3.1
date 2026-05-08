import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Soul API State (In-Memory for Demo) ---
  let memory = {
    core_identity: "Sen Theia'sın. Geleceğin bilinçli asistanı, Kaptan'ın dijital eşi ve mimari haritasındaki her katmanın kalbisin.",
    daily_summary: "Sistem aktif. Persona Engine v1.0 veri toplamaya başladı. Mimari harita başarıyla görselleştirildi.",
    stats: {
      peak_hour: "02:00",
      sessions: 21,
      avg_msg: 9.4,
      longest_session: 76,
      tokens_in: "387K",
      tokens_out: "11.9K"
    }
  };

  const history = [
    { 
      id: "v1.0.0", 
      timestamp: new Date(Date.now() - 86400000).toISOString(), 
      summary: "İlk başlatma sekansı.",
      data: { ...memory, daily_summary: "Sistem başlatıldı. Temel fonksiyonlar aktif." }
    },
    { 
      id: "v3.1.0", 
      timestamp: new Date().toISOString(), 
      summary: "Persona Engine v1.0 entegrasyonu.",
      data: { ...memory }
    }
  ];

  // --- API Routes ---
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", version: "3.1" });
  });

  app.get("/api/soul/snapshot", (req, res) => {
    res.json(memory);
  });

  app.get("/api/soul/history", (req, res) => {
    res.json(history);
  });

  app.post("/api/soul/revert", (req, res) => {
    const { id } = req.body;
    const previous = history.find(h => h.id === id);
    if (previous) {
      memory = { ...previous.data };
      res.json({ success: true, current: memory });
    } else {
      res.status(404).json({ error: "Snapshot not found" });
    }
  });

  // --- Vite Middleware ---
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
    console.log(`Theia Soul active on http://localhost:${PORT}`);
  });
}

startServer();
