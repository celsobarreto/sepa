const pool = require('./db');

(async () => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS resultado');
    console.log('Conectado ao MySQL! Resultado:', rows[0].resultado);
  } catch (err) {
    console.error('Erro ao conectar:', err);
  }
})();
