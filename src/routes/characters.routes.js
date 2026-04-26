const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/characters.controller");
const { validateCharacter } = require("../middleware/validate");

router.get("/", ctrl.listar);
router.get("/:id", ctrl.obtener);
router.post("/", validateCharacter, ctrl.crear);
router.put("/:id", ctrl.actualizar);
router.delete("/:id", ctrl.eliminar);

module.exports = router;
