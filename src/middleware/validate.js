/**
 * Valida que el cuerpo de la petición tenga los campos requeridos para un personaje.
 */
function validateCharacter(req, res, next) {
  const { nombre, color_piel, raza, fuerza, agilidad, magia, conocimiento } =
    req.body;

  const missing = [];
  if (!nombre) missing.push("nombre");
  if (!color_piel) missing.push("color_piel");
  if (!raza) missing.push("raza");

  if (missing.length > 0) {
    return res.status(400).json({
      error: "Campos obligatorios faltantes",
      faltantes: missing,
    });
  }

  const stats = { fuerza, agilidad, magia, conocimiento };
  for (const [key, value] of Object.entries(stats)) {
    if (value !== undefined) {
      const num = Number(value);
      if (isNaN(num) || num < 0 || num > 100) {
        return res.status(400).json({
          error: `El atributo '${key}' debe ser un número entre 0 y 100`,
        });
      }
    }
  }

  next();
}

module.exports = { validateCharacter };
