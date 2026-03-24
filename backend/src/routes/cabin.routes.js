import { Router } from "express";
import {
  getAllCabins,
  getCabinById,
  createCabin,
  updateCabin,
  deleteCabin,
} from "../controllers/cabin.controller.js";

import upload from "../middleware/upload.js";

const router = Router();

router.route("/").get(getAllCabins).post(upload.single("image"), createCabin);

router
  .route("/:id")
  .get(getCabinById)
  .patch(upload.single("image"), updateCabin)
  .delete(deleteCabin);

export default router;
