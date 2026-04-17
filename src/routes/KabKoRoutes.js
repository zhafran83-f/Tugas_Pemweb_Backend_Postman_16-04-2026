const express = require('express');
const router = express.Router();
const kabkoController = require('../controllers/KabKoController');

router.get('/KabKo', kabkoController.getAll);
router.get('/KabKo/:id', kabkoController.getById);
router.post('/KabKo', kabkoController.create);
router.put('/KabKo/:id', kabkoController.update);
router.delete('/KabKo/:id', kabkoController.remove);

router.get('/test', (req, res) => {
  res.send('KabKo route aktif');
});

module.exports = router;
