import express from "express";
import {
  createAdmin,
  deleteUser,
  getAllUsers,
  getMe,
  getUser,
  login,
  logout,
  updateUser,
} from "../controllers/user.controller.js";
import { protect } from "../middleware/Protect.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/create-admin", protect, createAdmin);
router.post("/login", login);
router.get("/", protect, getAllUsers);
router.get("/me", protect, getMe);
router.get("/:id", protect, getUser);
router.patch("/:id", protect, upload.single("avatar"), updateUser);
router.delete("/:id", protect, deleteUser);
router.post("/logout", logout);

export default router;
