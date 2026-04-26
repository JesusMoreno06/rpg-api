const { characters } = require("../models/db");

/**
 * Lógica de combate por turnos:
 *
 * Cada personaje tiene 4 atributos: fuerza, agilidad, magia, conocimiento.
 *
 * Se simulan hasta 10 rondas. En cada ronda:
 *   1. Se calcula el daño base del atacante = fuerza * 0.5 + magia * 0.3 + (random 0–20)
 *   2. El defensor puede esquivar si: rand(0–100) < agilidad * 0.4
 *   3. Si no esquiva, su HP se reduce en: daño - (conocimiento * 0.2)  (mín. 1)
 *   4. Los roles se alternan cada ronda.
 *
 * Puntuación final = HP restante + bonus de atributos / 10
 */

function calcularPuntaje(personaje) {
  return Math.round(
    personaje.fuerza * 0.3 +
      personaje.agilidad * 0.25 +
      personaje.magia * 0.25 +
      personaje.conocimiento * 0.2
  );
}

function simularBatalla(p1, p2) {
  let hp1 = 100;
  let hp2 = 100;
  const rondas = [];
  const MAX_RONDAS = 10;

  for (let ronda = 1; ronda <= MAX_RONDAS; ronda++) {
    if (hp1 <= 0 || hp2 <= 0) break;

    const log = { ronda, eventos: [] };

    // ── Turno de P1 ataca a P2 ──
    const danioP1 =
      p1.fuerza * 0.5 +
      p1.magia * 0.3 +
      Math.random() * 20;

    const esquivaP2 = Math.random() * 100 < p2.agilidad * 0.4;

    if (esquivaP2) {
      log.eventos.push(
        `${p2.nombre} esquivó el ataque de ${p1.nombre} gracias a su agilidad (${p2.agilidad}).`
      );
    } else {
      const reduccion = p2.conocimiento * 0.2;
      const danioReal = Math.max(1, Math.round(danioP1 - reduccion));
      hp2 = Math.max(0, hp2 - danioReal);
      log.eventos.push(
        `${p1.nombre} atacó a ${p2.nombre} causando ${danioReal} de daño. HP de ${p2.nombre}: ${hp2}.`
      );
    }

    if (hp2 <= 0) {
      log.eventos.push(`${p2.nombre} ha sido derrotado.`);
      rondas.push(log);
      break;
    }

    // ── Turno de P2 ataca a P1 ──
    const danioP2 =
      p2.fuerza * 0.5 +
      p2.magia * 0.3 +
      Math.random() * 20;

    const esquivaP1 = Math.random() * 100 < p1.agilidad * 0.4;

    if (esquivaP1) {
      log.eventos.push(
        `${p1.nombre} esquivó el ataque de ${p2.nombre} gracias a su agilidad (${p1.agilidad}).`
      );
    } else {
      const reduccion = p1.conocimiento * 0.2;
      const danioReal = Math.max(1, Math.round(danioP2 - reduccion));
      hp1 = Math.max(0, hp1 - danioReal);
      log.eventos.push(
        `${p2.nombre} atacó a ${p1.nombre} causando ${danioReal} de daño. HP de ${p1.nombre}: ${hp1}.`
      );
    }

    if (hp1 <= 0) {
      log.eventos.push(`${p1.nombre} ha sido derrotado.`);
    }

    rondas.push(log);
  }

  return { hp1: Math.max(0, hp1), hp2: Math.max(0, hp2), rondas };
}

// POST /batallas
function batallar(req, res) {
  const { personaje1_id, personaje2_id } = req.body;

  if (!personaje1_id || !personaje2_id) {
    return res.status(400).json({
      error: "Se requieren los campos 'personaje1_id' y 'personaje2_id'",
    });
  }

  if (personaje1_id === personaje2_id) {
    return res.status(400).json({
      error: "Un personaje no puede batallar contra sí mismo",
    });
  }

  const p1 = characters.find((c) => c.id === personaje1_id);
  const p2 = characters.find((c) => c.id === personaje2_id);

  if (!p1) return res.status(404).json({ error: `Personaje con id '${personaje1_id}' no encontrado` });
  if (!p2) return res.status(404).json({ error: `Personaje con id '${personaje2_id}' no encontrado` });

  const { hp1, hp2, rondas } = simularBatalla(p1, p2);

  const puntaje1 = calcularPuntaje(p1) + hp1;
  const puntaje2 = calcularPuntaje(p2) + hp2;

  let ganador, resultado;
  if (puntaje1 > puntaje2) {
    ganador = p1;
    resultado = `${p1.nombre} venció a ${p2.nombre}`;
  } else if (puntaje2 > puntaje1) {
    ganador = p2;
    resultado = `${p2.nombre} venció a ${p1.nombre}`;
  } else {
    ganador = null;
    resultado = "¡Empate! Ambos personajes terminaron con el mismo puntaje";
  }

  return res.json({
    resultado,
    ganador: ganador
      ? { id: ganador.id, nombre: ganador.nombre, raza: ganador.raza }
      : null,
    puntajes: {
      [p1.nombre]: { hp_final: hp1, puntaje_total: puntaje1 },
      [p2.nombre]: { hp_final: hp2, puntaje_total: puntaje2 },
    },
    total_rondas: rondas.length,
    detalle_combate: rondas,
  });
}

module.exports = { batallar };
