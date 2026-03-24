import mongoose from "mongoose";

const guestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Guest must have a name"],
      trim: true,
      minlength: [3, "Name must be at least 3 characters"],
    },

    email: {
      type: String,
      required: [true, "Guest must have an email"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    },

    nationality: {
      type: String,
      required: [true, "Guest must have a nationality"],
      trim: true,
      minlength: [2, "Nationality must be at least 2 characters"],
    },

    countryFlag: {
      type: String,
      required: [true, "Guest must have a country flag"],
      trim: true,
    },

    nationalId: {
      type: String, // ✅ must be string
      required: [true, "National ID is required"],
      trim: true,
      minlength: [3, "National ID must be at least 3 characters"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Clean response like real APIs
guestSchema.set("toJSON", {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  },
});

export default mongoose.model("Guest", guestSchema);
