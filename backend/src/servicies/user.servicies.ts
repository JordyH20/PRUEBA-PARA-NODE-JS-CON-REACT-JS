import { pool } from "../config/db";
import bcrypt from "bcrypt";
import { generateEmail } from "../utils/generateEmails";
import { validateUsername, validatePassword, validateIdentification} from "../utils/validators";

    export const createUser = async (data: any) => {
      const { nombres, apellidos, identificacion, username, password, role_id } =
        data;

      // VALIDACIONES
      if (!validateUsername(username)) {
        throw new Error("Username inválido");
      }

      if (!validatePassword(password)) {
        throw new Error("Password inválido");
      }

      if (!validateIdentification(identificacion)) {
        throw new Error("Identificación inválida");
      }

      // Verificar duplicado username
      const userExists = await pool.query(
          "SELECT * FROM users WHERE username = $1",
          [username]
      );

      if (userExists.rows.length > 0) {
          throw new Error("Username ya existe");
      }

      // Generar email
      const email = await generateEmail(nombres, apellidos, pool);

      // Encriptar password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insertar
      const result = await pool.query(
        `INSERT INTO users 
        (nombres, apellidos, identificacion, username, email, password, role_id)
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *`,
          [
            nombres,
            apellidos,
            identificacion,
            username,
            email,
            hashedPassword,
            role_id,
          ]
      );

      return result.rows[0];
    };


// LISTAR USUARIOS
  export const getUsers = async () => {
    const result = await pool.query("SELECT * FROM users ORDER BY id DESC");
    return result.rows;
  };

  //  ACTUALIZAR USUARIO
  export const updateUser = async (id: number, data: any) => {
    const { nombres, status } = data;

    await pool.query(
      "UPDATE users SET nombres = COALESCE($1, nombres), status = COALESCE($2, status) WHERE id = $3",
      [nombres, status, id]
    );

    return { message: "Usuario actualizado" };
  };