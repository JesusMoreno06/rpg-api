const { v4: uuidv4 } = require("uuid");

// Base de datos en memoria
const characters = [
  {
    id: uuidv4(),
    nombre: "Zara la Sombría",
    color_piel: "azul oscuro",
    raza: "Demonia",
    fuerza: 78,
    agilidad: 88,
    magia: 95,
    conocimiento: 60,
  },
  {
    id: uuidv4(),
    nombre: "Torvak Piedrahierro",
    color_piel: "gris",
    raza: "Gólem",
    fuerza: 99,
    agilidad: 20,
    magia: 5,
    conocimiento: 45,
  },
  {
    id: uuidv4(),
    nombre: "Sylvana Vientoclaro",
    color_piel: "verde pálido",
    raza: "Feérica",
    fuerza: 35,
    agilidad: 97,
    magia: 72,
    conocimiento: 90,
  },
  {
    id: uuidv4(),
    nombre: "Drogan Cenizas",
    color_piel: "rojizo",
    raza: "Semi-dragón",
    fuerza: 92,
    agilidad: 55,
    magia: 68,
    conocimiento: 50,
  },
  {
    id: uuidv4(),
    nombre: "Mireth la Sabia",
    color_piel: "dorado",
    raza: "Celestial",
    fuerza: 30,
    agilidad: 60,
    magia: 88,
    conocimiento: 99,
  },
  {
    id: uuidv4(),
    nombre: "Kael Espinafría",
    color_piel: "blanco gélido",
    raza: "No-muerto",
    fuerza: 70,
    agilidad: 75,
    magia: 60,
    conocimiento: 70,
  },
];

module.exports = { characters };
