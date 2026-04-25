import { Request, Response } from "express";
import { createUser, getUsers, updateUser } from "../servicies/user.servicies";
import { pool } from "../config/db";
import xlsx from "xlsx";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const user = await createUser(req.body);
    res.json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};


//  LISTAR
export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch {
    res.status(500).json({ message: "Error obteniendo usuarios" });
  }
};

// ACTUALIZAR
export const updateUserController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await updateUser(Number(id), req.body);
    res.json(result);
  } catch {
    res.status(500).json({ message: "Error actualizando usuario" });
  }
};

//  CARGA MASIVA EXCEL
export const uploadUsers = async (req: any, res: any) => {
  try {
    const file = req.file;

    const workbook = xlsx.readFile(file.path);
    const sheetName = workbook.SheetNames[0];

    if (!sheetName) {
      throw new Error("El archivo Excel no tiene hojas");
    }

   const sheet = workbook.Sheets[sheetName];
    if (!sheet) {
      throw new Error("Hoja no encontrada");
    }
    const data: any[] = xlsx.utils.sheet_to_json(sheet);

    for (const u of data) {
      await pool.query(
        `INSERT INTO users (nombres, apellidos, identificacion, username, email, password, role_id)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [
          u.nombres || "Nombre",
          u.apellidos || "Apellido",
          u.identificacion || "0000000000",
          u.username,
          u.email,
          "123456", // ⚠️ simple para prueba
          2, // USER
        ]
      );
    }

    res.json({ message: "Carga masiva exitosa" });
  } catch (error) {
    res.status(500).json({ message: "Error en carga masiva" });
  }
};