console.log('FILE INDEX INI:', 'Tugas (16-04-2026)')
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

const pesertaRoutes = require('./routes/pesertaRoutes');

const provinsiRoutes = require('./routes/provinsiRoutes');

const KabKoRoutes = require('./routes/KabKoRoutes');
console.log(KabKoRoutes);
console.log('MASUK INDEX');
console.log('KabKoRoutes', KabKoRoutes);

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => {
  res.send('TEST LANGSUNG INDEX');
});

// ✅ ROUTE
app.use('/api', pesertaRoutes);
app.use('/api', provinsiRoutes);
app.use('/api', KabKoRoutes);

app.get('/', (req, res) => {
  res.send('API siap 🚀');
});

// DB check
pool.connect()
  .then(() => console.log('DB Connected ✅'))
  .catch(err => console.error('DB Error ❌', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});