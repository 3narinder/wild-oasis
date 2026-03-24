import { validationResult } from "express-validator";
import Cabin from "../modals/cabin.modal.js";
import cloudinary from "../config/cloudinary.js";

export const getAllCabins = async (req, res) => {
  try {
    const { discount, sortBy } = req.query;

    let query = {};

    if (discount === "no-discount") query.discount = 0;
    if (discount === "with-discount") query.discount = { $ne: 0 };

    let mongoQuery = Cabin.find(query);

    if (sortBy) {
      const [field, direction] = sortBy.split("-");
      const sortDirection = direction === "asc" ? 1 : -1;
      mongoQuery = mongoQuery.sort({ [field]: sortDirection });
    }

    const cabins = await mongoQuery;

    res.status(200).json(cabins);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching cabins" });
  }
};

export const getCabinById = async (req, res) => {
  try {
    const cabin = await Cabin.findById(req.params.id);

    if (!cabin) return res.status(404).json({ msg: "Cabin not found" });

    res.status(200).json(cabin);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching cabin" });
  }
};

export const createCabin = async (req, res) => {
  try {
    const cabinData = {
      ...req.body,
      regularPrice: Number(req.body.regularPrice),
      maxCapacity: Number(req.body.maxCapacity),
      discount: Number(req.body.discount || 0),
      image: req.file?.path,
      imagePublicId: req.file?.filename,
    };

    const newCabin = new Cabin(cabinData);
    const savedCabin = await newCabin.save();

    res.status(201).json(savedCabin);
  } catch (error) {
    console.error("CREATE CABIN ERROR:", error);
    res.status(500).json({
      msg: "There is an error creating cabin",
      error: error.message,
    });
  }
};

export const updateCabin = async (req, res) => {
  try {
    const cabin = await Cabin.findById(req.params.id);
    if (!cabin) return res.status(404).json({ msg: "Cabin not found" });

    // Update only provided fields
    if (req.body.name !== undefined) cabin.name = req.body.name;

    if (req.body.description !== undefined)
      cabin.description = req.body.description;

    if (req.body.regularPrice !== undefined)
      cabin.regularPrice = Number(req.body.regularPrice);

    if (req.body.maxCapacity !== undefined)
      cabin.maxCapacity = Number(req.body.maxCapacity);

    if (req.body.discount !== undefined)
      cabin.discount = Number(req.body.discount);

    // Handle image update
    if (req.file) {
      if (cabin.imagePublicId) {
        await cloudinary.uploader.destroy(cabin.imagePublicId);
      }

      cabin.image = req.file.path;
      cabin.imagePublicId = req.file.filename;
    }

    // save triggers proper schema validation
    const savedCabin = await cabin.save();

    res.status(200).json(savedCabin);
  } catch (error) {
    console.error("UPDATE CABIN ERROR:", error);
    res.status(500).json({
      msg: "Error updating cabin",
      error: error.message,
    });
  }
};
export const deleteCabin = async (req, res) => {
  try {
    const deleted = await Cabin.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ msg: "Cabin not found" });

    res.status(200).json({ msg: "Cabin deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting cabin" });
  }
};
