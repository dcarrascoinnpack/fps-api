const express = require('express');
const router = express.Router();

const { getPool } = require('../config/db');
const {
  obtenerProcesosPorNp,
  obtenerProcesosPorOt
} = require('../services/produccion.service');

router.get('/test-db', async (req, res) => {
  try {
    const pool = await getPool();

    const result = await pool.request().query(`
      SELECT
        DB_NAME() AS databaseName,
        @@SERVERNAME AS serverName,
        GETDATE() AS serverDate
    `);

    res.json({
      ok: true,
      message: 'Conexión a SQL Server correcta',
      data: result.recordset[0]
    });
  } catch (error) {
    console.error('Error conectando a SQL Server:', error);

    res.status(500).json({
      ok: false,
      message: 'Error conectando a SQL Server'
    });
  }
});

router.get('/procesos-por-np/:np', async (req, res) => {
  try {
    const np = Number(req.params.np);

    if (!Number.isInteger(np) || np <= 0) {
      return res.status(400).json({
        ok: false,
        message: 'El parámetro NP debe ser un número entero válido'
      });
    }

    const procesos = await obtenerProcesosPorNp(np);

    res.json({
      ok: true,
      total: procesos.length,
      data: procesos
    });
  } catch (error) {
    console.error('Error consultando procesos por NP:', error);

    res.status(500).json({
      ok: false,
      message: 'Error consultando procesos por NP'
    });
  }
});

router.get('/procesos-por-ot/:ot', async (req, res) => {
  try {
    const ot = String(req.params.ot || '').trim();

    if (!ot || ot.length < 3 || ot.length > 50) {
      return res.status(400).json({
        ok: false,
        message: 'El parámetro OT debe ser válido'
      });
    }

    const procesos = await obtenerProcesosPorOt(ot);

    res.json({
      ok: true,
      total: procesos.length,
      data: procesos
    });
  } catch (error) {
    console.error('Error consultando procesos por OT:', error);

    res.status(500).json({
      ok: false,
      message: 'Error consultando procesos por OT'
    });
  }
});

module.exports = router;
