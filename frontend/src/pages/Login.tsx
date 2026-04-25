import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
    if (!identifier || !password) {
        toast.error("Todos los campos son obligatorios");
        return;
    }

    try {
        const res = await api.post("/login", { identifier, password });

        localStorage.setItem("user", JSON.stringify(res.data.user));

        toast.success("Login exitoso ");

    setTimeout(() => {
        navigate("/dashboard");
    }, 1000);
    } catch (error: any) {
        toast.error(error.response.data.message);
    }
    };

return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          type="text"
          placeholder="Usuario o email"
          className="w-full mb-2 p-2 border"
          onChange={(e) => setIdentifier(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full mb-4 p-2 border"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full p-2"
        >
          Ingresar
        </button>

      </div>
    </div>
  );
};

export default Login;