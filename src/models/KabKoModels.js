const pool = require('../config/db');

// GET ALL
const getAllKabko = async () => {
  const result = await pool.query('SELECT * FROM "KabKo" ORDER BY id ASC');
  return result.rows;
};

// GET BY ID
const getKabkoById = async (id) => {
  const result = await pool.query(
    'SELECT * FROM "KabKo" WHERE id = $1',
    [id]
  );
  return result.rows[0];
};

// CREATE
const createKabko = async (data) => {
  const { id_provinsi, nama } = data;

  const result = await pool.query(
    'INSERT INTO "KabKo"(id_provinsi, nama) VALUES ($1,$2) RETURNING *',
    [id_provinsi, nama]
  );

  return result.rows[0];
};

// UPDATE
const updateKabko = async (id, data) => {
  const { id_provinsi, nama } = data;

  const result = await pool.query(
    'UPDATE "KabKo" SET id_provinsi=$1, nama=$2 WHERE id=$3 RETURNING *',
    [id_provinsi, nama, id]
  );

  return result.rows[0];
};

// DELETE
const deleteKabko = async (id) => {
  await pool.query('DELETE FROM "KabKo" WHERE id=$1', [id]);
};

module.exports = {
  getAllKabko,
  getKabkoById,
  createKabko,
  updateKabko,
  deleteKabko
};