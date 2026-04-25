import { Pool } from "pg";

export const pool = new Pool({
  user: "DBA",
  host: "localhost",
  database: "bd_prueba",
  password: "clave1",
  port: 5432,
});


export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log(" Conectado a PostgreSQL");
    client.release();
  } catch (error) {
    console.error(" Error conectando a la BD:", error);
  }
};
