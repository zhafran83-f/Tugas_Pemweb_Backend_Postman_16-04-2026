const express = require('express');
const router = express.Router();
const pesertaController = require('../controllers/pesertaController');

router.get('/peserta', pesertaController.getAll);
router.get('/peserta/:id', pesertaController.getById);
router.post('/peserta', pesertaController.create);
router.put('/peserta/:id', pesertaController.update);
router.delete('/peserta/:id', pesertaController.remove);

module.exports = router;