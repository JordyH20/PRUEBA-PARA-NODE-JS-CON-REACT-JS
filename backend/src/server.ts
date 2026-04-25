
import app from "./app";
import { connectDB } from "./config/db";

const port = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectDB(); //  prueba conexión BD
    app.listen(port, () => {
      console.log(`REST API en el puerto ${port}`);
    });
  } catch (error) {
    console.error("Error al iniciar servidor:", error);
  }
};

startServer();