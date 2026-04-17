const pool = require('../config/db');

const getAllPeserta = async () => {
    const result = await pool.query('SELECT * FROM "Peserta" ORDER BY id DESC');
    return result.rows;
};

const getPesertaById = async (id) => {
    const result = await pool.query('SELECT * FROM "Peserta" WHERE id = $1', [id]);
    return result.rows[0];
};

const createPeserta = async (data) => {
    const {
        nama, tempatLahir, tanggalLahir,
        agama, alamat, telepon, jenis_kelamin, hobi, foto
    } = data;

    const result = await pool.query(
        `INSERT INTO "Peserta"
        (nama, tempatLahir, tanggalLahir, agama, alamat, telepon, jenis_kelamin, hobi, foto)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING *`,
        [nama, tempatLahir, tanggalLahir, agama, alamat, telepon, jenis_kelamin, hobi, foto]
    );

    return result.rows[0];
};

const updatePeserta = async (id, data) => {
    const {
        nama, tempatLahir, tanggalLahir,
        agama, alamat, telepon, jenis_kelamin, hobi, foto
    } = data;

    const result = await pool.query(
        `UPDATE "Peserta" SET
        nama=$1, tempatLahir=$2, tanggalLahir=$3,
        agama=$4, alamat=$5, telepon=$6,
        jenis_kelamin=$7, hobi=$8, foto=$9
        WHERE id=$10
        RETURNING *`,
        [nama, tempatLahir, tanggalLahir, agama, alamat, telepon, jenis_kelamin, hobi, foto, id]
    );

    return result.rows[0];
};

const deletePeserta = async (id) => {
    await pool.query('DELETE FROM "Peserta" WHERE id = $1', [id]);
};

module.exports = {
    getAllPeserta,
    getPesertaById,
    createPeserta,
    updatePeserta,
    deletePeserta
};