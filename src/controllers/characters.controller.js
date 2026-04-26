const { v4: uuidv4 } = require("uuid");
const { characters } = require("../models/db");

// GET /personajes
function listar(req, res) {
  return res.json({
    total: characters.length,
    personajes: characters,
  });
}

// GET /personajes/:id
function obtener(req, res) {
  const personaje = characters.find((c) => c.id === req.params.id);
  if (!personaje) {
    return res.status(404).json({ error: "Personaje no encontrado" });
  }
  return res.json(personaje);
}

// POST /personajes
function crear(req, res) {
  const { nombre, color_piel, raza, fuerza = 50, agilidad = 50, magia = 50, conocimiento = 50 } = req.body;

  const nuevo = {
    id: uuidv4(),
    nombre: nombre.trim(),
    color_piel: color_piel.trim(),
    raza: raza.trim(),
    fuerza: Number(fuerza),
    agilidad: Number(agilidad),
    magia: Number(magia),
    conocimiento: Number(conocimiento),
  };

  characters.push(nuevo);
  return res.status(201).json(nuevo);
}

// PUT /personajes/:id
function actualizar(req, res) {
  const index = characters.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Personaje no encontrado" });
  }

  const actual = characters[index];
  const { nombre, color_piel, raza, fuerza, agilidad, magia, conocimiento } = req.body;

  characters[index] = {
    ...actual,
    nombre: nombre?.trim() ?? actual.nombre,
    color_piel: color_piel?.trim() ?? actual.color_piel,
    raza: raza?.trim() ?? actual.raza,
    fuerza: fuerza !== undefined ? Number(fuerza) : actual.fuerza,
    agilidad: agilidad !== undefined ? Number(agilidad) : actual.agilidad,
    magia: magia !== undefined ? Number(magia) : actual.magia,
    conocimiento: conocimiento !== undefined ? Number(conocimiento) : actual.conocimiento,
  };

  return res.json(characters[index]);
}

// DELETE /personajes/:id
function eliminar(req, res) {
  const index = characters.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Personaje no encontrado" });
  }

  const eliminado = characters.splice(index, 1)[0];
  return res.json({ mensaje: "Personaje eliminado exitosamente", personaje: eliminado });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
