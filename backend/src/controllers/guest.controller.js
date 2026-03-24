import { validationResult } from "express-validator";
import Guest from "../modals/guest.modal.js";

export const getAllGuests = async (req, res) => {
  try {
    const guests = await Guest.find();
    res.status(200).json(guests);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching guests" });
  }
};

export const getGuestById = async (req, res) => {
  try {
    const guest = await Guest.findById(req.params.id);

    if (!guest) return res.status(404).json({ msg: "guest not found" });

    res.status(200).json(guest);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching guest" });
  }
};

export const createGuest = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const newGuest = new Guest(req.body);
    const savedGuest = await newGuest.save();

    res.status(201).json(savedGuest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating guest" });
  }
};

export const updateGuest = async (req, res) => {
  try {
    const updated = await Guest.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ msg: "Guest not found" });

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ msg: "Error updating Guest" });
  }
};

export const deleteGuest = async (req, res) => {
  try {
    const deleted = await Guest.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ msg: "Guest not found" });

    res.status(200).json({ msg: "Guest deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting Guest" });
  }
};

export const importGuestsFromFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: "Please upload a JSON file" });
    }

    const data = JSON.parse(req.file.buffer.toString());

    if (!Array.isArray(data)) {
      return res.status(400).json({ msg: "JSON must be an array of guests" });
    }

    // Optional: transform fullName -> name
    const formattedData = data.map((guest) => ({
      name: guest.name,
      email: guest.email,
      nationality: guest.nationality,
      countryFlag: guest.countryFlag,
      nationalId: guest.nationalId,
    }));

    const insertedGuests = await Guest.insertMany(formattedData);

    res.status(201).json({
      msg: "Guests imported successfully",
      count: insertedGuests.length,
      data: insertedGuests,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error importing guests" });
  }
};
