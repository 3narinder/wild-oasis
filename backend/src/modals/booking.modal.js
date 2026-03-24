import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },

    numNights: {
      type: Number,
      required: true,
      min: 1,
    },

    numGuests: {
      type: Number,
      required: true,
      min: 1,
    },

    cabinPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    extrasPrice: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ["unconfirmed", "checked-in", "checked-out"],
      default: "unconfirmed",
    },

    hadBreakfast: {
      type: Boolean,
      default: false,
    },

    isPaid: {
      type: Boolean,
      default: false,
    },

    observation: {
      type: String,
      trim: true,
      default: "nothing entered",
    },

    // 🔗 RELATIONS
    cabinId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cabin",
      required: true,
    },

    guestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guest",
      required: true,
    },
  },
  { timestamps: true },
);

// clean response
bookingSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  },
});

export default mongoose.model("Booking", bookingSchema);
