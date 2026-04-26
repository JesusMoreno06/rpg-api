const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──────────────────────────────────────────
app.use(express.json());

// ── Rutas ────────────────────────────────────────────────
const characterRoutes = require("./src/routes/characters.routes");
const battleRoutes = require("./src/routes/battles.routes");

app.use("/personajes", characterRoutes);
app.use("/batallas", battleRoutes);

// ── Ruta raíz ────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    mensaje: "API REST — RPG Battle System",
    version: "1.0.0",
    endpoints: {
      personajes: {
        "GET    /personajes":        "Listar todos los personajes",
        "GET    /personajes/:id":    "Obtener personaje por ID",
        "POST   /personajes":        "Crear personaje",
        "PUT    /personajes/:id":    "Actualizar personaje",
        "DELETE /personajes/:id":    "Eliminar personaje",
      },
      batallas: {
        "POST   /batallas": "Simular batalla entre dos personajes",
      },
    },
  });
});

// ── 404 ──────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Ruta '${req.path}' no encontrada` });
});

// ── Iniciar servidor ─────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = app;
