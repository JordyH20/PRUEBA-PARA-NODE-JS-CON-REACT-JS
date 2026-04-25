import { useEffect, useState } from "react";
import { api } from "../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // SOLO ADMIN
  useEffect(() => {
    if (user.role_id !== 1) {
      toast.error("No autorizado");
      navigate("/dashboard");
    }
  }, []);

  //  OBTENER USUARIOS
  const getUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch {
      toast.error("Error cargando usuarios");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // FILTRO
  const filteredUsers = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  // EDITAR USUARIO
  const updateUser = async (id: number) => {
    try {
      await api.put(`/users/${id}`, {
        nombres: "Editado Front"
      });

      toast.success("Usuario actualizado");
      getUsers();
    } catch {
      toast.error("Error actualizando usuario");
    }
  };

  // CAMBIAR ESTADO
  const toggleStatus = async (id: number, status: string) => {
    try {
      await api.put(`/users/${id}`, {
        status: status === "ACTIVO" ? "BLOQUEADO" : "ACTIVO",
      });

      toast.success("Estado actualizado");
      getUsers();
    } catch {
      toast.error("Error cambiando estado");
    }
  };

  // CARGA EXCEL
  const handleFile = async (e: any) => {
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append("file", file);

    try {
      await api.post("/users/upload", formData);

      toast.success("Carga masiva exitosa");
      getUsers();
    } catch {
      toast.error("Error al subir archivo");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Gestión de Usuarios</h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Volver
        </button>
      </div>


      <input
        type="text"
        placeholder="Buscar usuario..."
        className="border p-2 mb-4 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CARGA EXCEL */}
      <input
        type="file"
        onChange={handleFile}
        className="mb-4"
      />

      {/* TABLA */}
      <div className="overflow-auto bg-white shadow rounded">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th>ID</th>
              <th>Usuario</th>
              <th>Email</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.id} className="text-center border">
                <td>{u.id}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.status}</td>

                <td className="space-x-2 p-2">
                  <button
                    onClick={() => updateUser(u.id)}
                    className="bg-yellow-400 px-2 py-1 rounded"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => toggleStatus(u.id, u.status)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Cambiar Estado
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;