// server.js
import "dotenv/config.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./src/db/db.js";
import cabinRouter from "./src/routes/cabin.routes.js";
import guestRouter from "./src/routes/guest.routes.js";
import settingRouter from "./src/routes/setting.routes.js";
import bookingRouter from "./src/routes/booking.routes.js";
import userRouter from "./src/routes/user.routes.js";

if (!process.env.MONGO_URI) {
  console.error("ERROR: MONGO_URI is missing or empty in .env file!");
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173", // ✅ EXACT frontend URL
    credentials: true, // ✅ allow cookies
  }),
);

app.use(express.json());

app.use(cookieParser());

app.use("/api/cabins", cabinRouter);
app.use("/api/guests", guestRouter);
app.use("/api/settings", settingRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/users", userRouter);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running → http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Server start failed:", err);
  }
};

startServer();
