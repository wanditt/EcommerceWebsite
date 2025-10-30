const mysql2 = require("mysql2/promise");
require("dotenv").config();

const pool = mysql2.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  socketPath: process.env.DB_SOCKET_PATH || "",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
async function query(sql, params) {
  const [rows, fields] = await pool.execute(sql, params);
  return rows;
}
module.exports = { query };