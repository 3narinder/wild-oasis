import { Router } from "express";
import {
  createGuest,
  deleteGuest,
  getAllGuests,
  getGuestById,
  updateGuest,
  importGuestsFromFile,
} from "../controllers/guest.controller.js";
import upload from "../middleware/JsonUpload.js";

const router = Router();

router.route("/").get(getAllGuests).post(createGuest);

router.route("/:id").get(getGuestById).patch(updateGuest).delete(deleteGuest);

router.post("/import", upload.single("file"), importGuestsFromFile);

export default router;
