import { pool } from "../config/db";
import bcrypt from "bcrypt";


// LOGIN 
export const loginUser = async (identifier: string, password: string) => {
    // Buscar por username o email
    const result = await pool.query(
        "SELECT * FROM users WHERE username = $1 OR email = $1",
        [identifier]
    );

    if (result.rows.length === 0) {
        throw new Error("Usuario no encontrado");
    }

    const user = result.rows[0];

    // Verificar si está bloqueado
    if (user.status === "BLOQUEADO") {
        throw new Error("Usuario bloqueado");
    }

    // Verificar contraseña
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
        // aumentar intentos
        await pool.query(
            "UPDATE users SET intentos = intentos + 1 WHERE id = $1",
            [user.id]
        );

        // verificar si llegó a 3 intentos
        if (user.intentos + 1 >= 3) {
            await pool.query(
                "UPDATE users SET status = 'BLOQUEADO' WHERE id = $1",
                [user.id]
            );
            throw new Error("Usuario bloqueado por intentos");
        }

        throw new Error("Contraseña incorrecta");
    }

    // resetear intentos
    await pool.query(
        "UPDATE users SET intentos = 0 WHERE id = $1",
        [user.id]
    );

    // verificar sesión activa
    const activeSession = await pool.query(
        "SELECT * FROM sessions WHERE user_id = $1 AND fecha_fin IS NULL",
        [user.id]
    );

    if (activeSession.rows.length > 0) {
        throw new Error("Ya existe una sesión activa");
    }

    // crear sesión
    await pool.query(
        "INSERT INTO sessions (user_id, fecha_inicio) VALUES ($1, NOW())",
        [user.id]
    );

    return {
        message: "Login exitoso",
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
        },
    };
};





// LOGOUT
export const logoutUser = async (user_id: number) => {
  const session = await pool.query(
    "SELECT * FROM sessions WHERE user_id = $1 AND fecha_fin IS NULL",
    [user_id]
  );

  if (session.rows.length === 0) {
    throw new Error("No hay sesión activa");
  }

  await pool.query(
    "UPDATE sessions SET fecha_fin = NOW() WHERE user_id = $1 AND fecha_fin IS NULL",
    [user_id]
  );

  return { message: "Logout exitoso" };
};


// 📊 DASHBOARD
export const getDashboard = async () => {
  const activos = await pool.query(
    "SELECT COUNT(*) FROM users WHERE status = 'ACTIVO'"
  );

  const bloqueados = await pool.query(
    "SELECT COUNT(*) FROM users WHERE status = 'BLOQUEADO'"
  );

  const sesiones = await pool.query(
    "SELECT COUNT(*) FROM sessions WHERE fecha_fin IS NULL"
  );

  return {
    usuarios_activos: activos.rows[0].count,
    usuarios_bloqueados: bloqueados.rows[0].count,
    sesiones_activas: sesiones.rows[0].count,
  };
};