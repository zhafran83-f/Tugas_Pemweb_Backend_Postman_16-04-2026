const provinsiModel = require('../models/provinsiModels');

const getAll = async (req, res) => {
    try {
        const data = await provinsiModel.getAllProvinsi();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getById = async (req, res) => {
    try {
        const data = await provinsiModel.getProvinsiById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    try {
        const data = await provinsiModel.createProvinsi(req.body);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const update = async (req, res) => {
    try {
        const data = await provinsiModel.updateProvinsi(req.params.id, req.body);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        await provinsiModel.deleteProvinsi(req.params.id);
        res.json({ message: 'Data Provinsi berhasil dihapus' });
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