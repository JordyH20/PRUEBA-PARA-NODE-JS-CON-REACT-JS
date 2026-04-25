import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [data, setData] = useState<any>({});
  const navigate = useNavigate();

  // PROTEGER RUTA
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/");
    }
  }, []);

  // OBTENER DATOS
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/dashboard");
        setData(res.data);
      } catch (error: any) {
        toast.error("Error cargando dashboard");
      }
    };

    fetchData();
  }, []);

  //  LOGOUT
  const handleLogout = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    try {
      await api.post("/logout", { user_id: user.id });

      localStorage.removeItem("user");

      toast.success("Sesión cerrada correctamente 👋");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error al cerrar sesión");
    }
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
     
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-600">
            Bienvenido, <strong>{user.username}</strong>
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded shadow"
        >
          Cerrar sesión
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-500 text-white p-4 rounded shadow">
          <h2 className="text-lg">Usuarios Activos</h2>
          <p className="text-2xl font-bold">{data.usuarios_activos || 0}</p>
        </div>

        <div className="bg-red-500 text-white p-4 rounded shadow">
          <h2 className="text-lg">Usuarios Bloqueados</h2>
          <p className="text-2xl font-bold">{data.usuarios_bloqueados || 0}</p>
        </div>

        <div className="bg-blue-500 text-white p-4 rounded shadow">
          <h2 className="text-lg">Sesiones Activas</h2>
          <p className="text-2xl font-bold">{data.sesiones_activas || 0}</p>
        </div>
      </div>

     <button
         onClick={() => navigate("/users")}
          className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
      >
          Ver usuarios
      </button>
    </div>
  );
};

export default Dashboard;