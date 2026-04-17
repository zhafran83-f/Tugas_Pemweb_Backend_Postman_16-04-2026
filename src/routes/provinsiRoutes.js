const express = require('express');
const router = express.Router();
const provinsiController = require('../controllers/provinsiController');

router.get('/provinsi', provinsiController.getAll);
router.get('/provinsi/:id', provinsiController.getById);
router.post('/provinsi', provinsiController.create);
router.put('/provinsi/:id', provinsiController.update);
router.delete('/provinsi/:id', provinsiController.remove);

module.exports = router;