import Settings from "../modals/setting.modal.js";

// CREATE (only if none exists)
export const createSettings = async (req, res) => {
  try {
    const existing = await Settings.findOne();
    if (existing) {
      return res.status(400).json({
        msg: "Settings already exist. Use update instead.",
      });
    }

    const settings = await Settings.create(req.body);
    res.status(201).json(settings);
  } catch (err) {
    res.status(500).json({ msg: "Error creating settings" });
  }
};

// GET single settings
export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.findOne();
    if (!settings) return res.status(404).json({ msg: "Settings not found" });

    res.status(200).json(settings);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching settings" });
  }
};

// UPDATE existing settings
export const updateSettings = async (req, res) => {
  try {
    const settings = await Settings.findOne();
    if (!settings)
      return res.status(404).json({ msg: "Create settings first" });

    Object.assign(settings, req.body);
    await settings.save();

    res.status(200).json(settings);
  } catch (err) {
    res.status(500).json({ msg: "Error updating settings" });
  }
};
