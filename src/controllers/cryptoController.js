import pool from '../config/database.js';
import axios from 'axios';


export const getCryptos = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT c.*, p.price_usd, p.percent_change_24h 
      FROM cryptocurrencies c
      JOIN crypto_prices p ON c.id = p.crypto_id
      WHERE p.timestamp = (
        SELECT MAX(timestamp) FROM crypto_prices 
        WHERE crypto_id = c.id
      )
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Añade esta nueva función para el histórico
export const getCryptoHistory = async (req, res) => {
  try {
    const { symbol } = req.params;
    
    const [rows] = await pool.query(`
      SELECT p.price_usd, p.timestamp 
      FROM crypto_prices p
      JOIN cryptocurrencies c ON p.crypto_id = c.id
      WHERE c.symbol = ?
      ORDER BY p.timestamp DESC
      LIMIT 30  -- Últimos 30 registros
    `, [symbol.toUpperCase()]);
    
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Función para actualizar datos (opcional)
export const updateCryptoData = async (req, res) => {
  try {
    // Tu lógica para actualizar desde la API aquí
    res.json({ message: 'Datos actualizados' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};