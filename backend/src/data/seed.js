import dotenv from "dotenv";
dotenv.config(); // MUST be before using process.env

import mongoose from "mongoose";
import { seedBookings } from "./seedBookings.js";

const runSeed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    console.log("Current working dir:", process.cwd());
    console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

    await seedBookings();

    console.log("Done");
    process.exit();
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
};

runSeed();
