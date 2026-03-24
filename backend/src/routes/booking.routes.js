import { Router } from "express";
import {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
  getStaysAfterDate,
  getTodaysActivity,
} from "../controllers/booking.controller.js";

const router = Router();

router.get("/", getBookings);
router.get("/stays-after-date", getStaysAfterDate);
router.get("/today-activity", getTodaysActivity);
router.post("/", createBooking);
router.get("/:id", getBookingById);
router.patch("/:id", updateBooking);
router.delete("/:id", deleteBooking);

export default router;
