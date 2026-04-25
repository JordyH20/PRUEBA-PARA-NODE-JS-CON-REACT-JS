
import { Router } from "express";
import { registerUser, listUsers, updateUserController, uploadUsers } from "./controllers/user.controller";
import { upload } from "./config/multer";
import { login, logout, dashboard } from "./controllers/auth.controller";

const router = Router();

//AUTH ROUTES
router.post("/login", login);
router.post("/logout", logout);

// USERS
router.post("/register", registerUser);
router.get("/dashboard", dashboard);

router.get("/users", listUsers);
router.put("/users/:id", updateUserController);
router.post("/users/upload", upload.single("file"), uploadUsers);

export default router;