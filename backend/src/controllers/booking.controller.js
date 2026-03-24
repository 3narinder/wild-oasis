import Booking from "../modals/booking.modal.js";
import { startOfDay, endOfDay } from "date-fns";

// GET all bookings
export const getBookings = async (req, res) => {
  try {
    const { status, sortBy, page = 1, limit = 10 } = req.query;

    const pageNumber = Number(page);
    const pageSize = Number(limit);

    let query = {};

    if (status && status !== "all") {
      query.status = status;
    }

    let mongoQuery = Booking.find(query)
      .populate("guestId", "name email nationalId countryFlag")
      .populate("cabinId", "name regularPrice");

    if (sortBy) {
      const [field, direction] = sortBy.split("-");
      const sortDirection = direction === "asc" ? 1 : -1;
      mongoQuery = mongoQuery.sort({ [field]: sortDirection });
    } else {
      mongoQuery = mongoQuery.sort({ createdAt: -1 });
    }

    const skip = (pageNumber - 1) * pageSize;
    mongoQuery = mongoQuery.skip(skip).limit(pageSize);

    const bookings = await mongoQuery;
    const total = await Booking.countDocuments(query);

    res.status(200).json({ data: bookings, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

// GET single booking
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("guestId", "name email nationalId countryFlag")
      .populate("cabinId", "name regularPrice");

    if (!booking) return res.status(404).json({ msg: "Booking not found" });

    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching booking" });
  }
};

// CREATE booking
export const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) {
    console.error("BOOKING ERROR:", err);
    res.status(400).json({
      message: err.message,
      details: err.errors,
    });
  }
};

// UPDATE booking
export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!booking) return res.status(404).json({ msg: "Booking not found" });

    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ msg: "Error updating booking" });
  }
};

// DELETE booking
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) return res.status(404).json({ msg: "Booking not found" });

    res.status(200).json({ msg: "Booking deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting booking" });
  }
};

//get stays after a date
export const getStaysAfterDate = async (req, res) => {
  try {
    // Accept number of days, default to 7
    const { last = 7 } = req.query;

    // Calculate the start date
    const start = new Date();
    start.setDate(start.getDate() - Number(last));
    start.setHours(0, 0, 0, 0);

    // Fetch all stays after that date
    const stays = await Booking.find({
      startDate: { $gte: start },
    })
      .populate("guestId", "name email nationalId countryFlag")
      .populate("cabinId", "name regularPrice")
      .sort({ startDate: 1 });

    // Split by status
    const confirmedStays = stays.filter((s) => s.status !== "unconfirmed");
    const unconfirmedStays = stays.filter((s) => s.status === "unconfirmed");

    res.status(200).json({
      type: "stays",
      total: stays.length,
      confirmed: {
        total: confirmedStays.length,
        data: confirmedStays,
      },
      unconfirmed: {
        total: unconfirmedStays.length,
        data: unconfirmedStays,
      },
      data: stays,
    });
  } catch (error) {
    console.error("GET STAYS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// GET /api/bookings/today-activity
export const getTodaysActivity = async (req, res) => {
  try {
    const todayStart = startOfDay(new Date());
    const todayEnd = endOfDay(new Date());

    const stays = await Booking.find({
      $or: [
        // Unconfirmed bookings scheduled to start today
        {
          status: "unconfirmed",
          startDate: { $gte: todayStart, $lte: todayEnd },
        },
        // Checked-in bookings scheduled to end today
        {
          status: "checked-in",
          endDate: { $gte: todayStart, $lte: todayEnd },
        },
      ],
    }).populate("guestId cabinId");

    res.status(200).json({ data: stays });
  } catch (error) {
    console.error("Error fetching today's activity:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
