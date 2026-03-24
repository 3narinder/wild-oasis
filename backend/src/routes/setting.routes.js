import { Router } from "express";
import {
  createSettings,
  getSettings,
  updateSettings,
} from "../controllers/setting.controller.js";

const router = Router();

router.post("/", createSettings); // create once
router.get("/", getSettings); // fetch
router.patch("/", updateSettings); // update only

export default router;
