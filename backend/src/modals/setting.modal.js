import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    minBookingLength: { type: Number, required: true, min: 1 },
    maxBookingLength: { type: Number, required: true, min: 1 },
    maxGuestsPerBooking: { type: Number, required: true, min: 1 },
    breakfastPrice: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

settingsSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  },
});

export default mongoose.model("Settings", settingsSchema);
