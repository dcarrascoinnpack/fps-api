require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const healthRoutes = require('./routes/health.routes');
const produccionRoutes = require('./routes/produccion.routes');
const apiKeyAuth = require('./middlewares/auth.middleware');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/health', healthRoutes);

app.use('/api/produccion', apiKeyAuth, produccionRoutes);

const port = process.env.PORT || 3002;

app.listen(port, () => {
  console.log(`FPS API corriendo en http://localhost:${port}`);
});
