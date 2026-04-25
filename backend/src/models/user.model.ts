export interface User {
  id?: number;
  nombres: string;
  apellidos: string;
  identificacion: string;
  username: string;
  email: string;
  password: string;
  status?: string;
  role_id: number;
}