const pool = require('../config/db');

const getAllProvinsi = async () => {
    const result = await pool.query('SELECT * FROM "Provinsi" ORDER BY id');
    return result.rows;
};

const getProvinsiById = async (id) => {
    const result = await pool.query(
        'SELECT * FROM "Provinsi" WHERE id = $1',
        [id]
    );
    return result.rows[0];
};

const createProvinsi = async (data) => {
    const { nama } = data;

    const result = await pool.query(
        'INSERT INTO "Provinsi"(nama) VALUES ($1) RETURNING *',
        [nama]
    );

    return result.rows[0];
};

const updateProvinsi = async (id, data) => {
    const { nama } = data;

    const result = await pool.query(
        'UPDATE "Provinsi" SET nama=$1 WHERE id=$2 RETURNING *',
        [nama, id]
    );

    return result.rows[0];
};

const deleteProvinsi = async (id) => {
    await pool.query(
        'DELETE FROM "Provinsi" WHERE id=$1',
        [id]
    );
};

module.exports = {
    getAllProvinsi,
    getProvinsiById,
    createProvinsi,
    updateProvinsi,
    deleteProvinsi
};