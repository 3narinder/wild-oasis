import mongoose from "mongoose";

const cabinSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "A cabin must have a name"],
      trim: true,
      minlength: [3, "Cabin name must be at least 3 characters"],
    },
    maxCapacity: {
      type: Number,
      required: [true, "A cabin must have a max capacity"],
      min: [1, "Capacity must be at least 1"],
    },
    regularPrice: {
      type: Number,
      required: [true, "A cabin must have a regular price"],
      min: [0, "Price cannot be negative"],
    },
    discount: {
      type: Number,
      default: 0,
      validate: {
        validator: function (val) {
          return val <= this.regularPrice;
        },
        message:
          "Discount cannot be higher than regular price. Error from server",
      },
    },
    description: {
      type: String,
      required: [true, "Please provide a cabin description"],
      trim: true,
      minlength: [10, "Description must be at least 10 characters"],
    },
    image: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1631630259742-c0f0b17c6c10?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      set: (v) => (v === "" || v == null ? undefined : v),
    },
    imagePublicId: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

cabinSchema.virtual("finalPrice").get(function () {
  return this.regularPrice - this.discount;
});

export default mongoose.model("Cabin", cabinSchema);
