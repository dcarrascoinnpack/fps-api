const { sql, getPool } = require('../config/db');

async function obtenerProcesosPorNp(np) {
  const pool = await getPool();

  const result = await pool.request()
    .input('np', sql.Int, np)
    .query(`
      SELECT TOP 1000
        NumeroLinea,
        N_Pliego,
        NP,
        OT,
        ITEM,
        Proceso,
        AG_id_ZZZListaProcesos,
        Proceso_ZZZProcesosWeb,
        ItemCode,
        ItemName
      FROM dbo.ZZZProcesos_Por_NP
      WHERE NP = @np
      ORDER BY OT, ITEM, NumeroLinea
    `);

  return result.recordset;
}

async function obtenerProcesosPorOt(ot) {
  const pool = await getPool();

  const result = await pool.request()
    .input('ot', sql.VarChar(50), ot)
    .query(`
      SELECT TOP 1000
        NumeroLinea,
        N_Pliego,
        NP,
        OT,
        ITEM,
        Proceso,
        AG_id_ZZZListaProcesos,
        Proceso_ZZZProcesosWeb,
        ItemCode,
        ItemName
      FROM dbo.ZZZProcesos_Por_NP
      WHERE OT = @ot
      ORDER BY ITEM, NumeroLinea
    `);

  return result.recordset;
}

module.exports = {
  obtenerProcesosPorNp,
  obtenerProcesosPorOt
};
