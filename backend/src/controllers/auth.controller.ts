import { Request, Response } from "express";
import { loginUser, logoutUser, getDashboard } from "../servicies/auth.service";


export const login = async (req: Request, res: Response) => {
  try {
    const { identifier, password } = req.body;
    const result = await loginUser(identifier, password);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};



export const logout = async (req: any, res: any) => {
  try {
    const { user_id } = req.body;
    const result = await logoutUser(user_id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};



export const dashboard = async (req: any, res: any) => {
  try {
    const data = await getDashboard();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error dashboard" });
  }
};