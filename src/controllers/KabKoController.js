const kabkoModel = require('../models/KabKoModels');

// GET ALL
const getAll = async (req, res) => {
  try {
    const data = await kabkoModel.getAllKabko();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET BY ID
const getById = async (req, res) => {
  try {
    const data = await kabkoModel.getKabkoById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
const create = async (req, res) => {
  try {
    const data = await kabkoModel.createKabko(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
const update = async (req, res) => {
  try {
    const data = await kabkoModel.updateKabko(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
const remove = async (req, res) => {
  try {
    await kabkoModel.deleteKabko(req.params.id);
    res.json({ message: 'Data KabKo berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};