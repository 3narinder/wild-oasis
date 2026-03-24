import Booking from "../modals/booking.modal.js";
import Cabin from "../modals/cabin.modal.js";
import Guest from "../modals/guest.modal.js";
import { bookings } from "./data-bookings.js";

function calculateNights(startDate, endDate) {
  const diff = new Date(endDate) - new Date(startDate);
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export const seedBookings = async () => {
  try {
    console.log("🧹 Deleting old bookings...");
    await Booking.deleteMany();

    const cabins = await Cabin.find().sort({ createdAt: 1 });
    const guests = await Guest.find().sort({ createdAt: 1 });

    if (!cabins.length || !guests.length) {
      throw new Error("Seed cabins and guests first.");
    }

    const today = new Date();

    const formattedBookings = bookings.map((item) => {
      const cabin = cabins[item.cabinId - 1];
      const guest = guests[item.guestId - 1];

      const numNights = calculateNights(item.startDate, item.endDate);

      const cabinPrice =
        numNights * (cabin.regularPrice - (cabin.discount || 0));

      const extrasPrice = item.hasBreakfast
        ? numNights * 15 * item.numGuests
        : 0;

      const totalPrice = cabinPrice + extrasPrice;

      let status;
      const start = new Date(item.startDate);
      const end = new Date(item.endDate);

      if (end < today) status = "checked-out";
      else if (start > today) status = "unconfirmed";
      else status = "checked-in";

      return {
        startDate: item.startDate,
        endDate: item.endDate,
        numNights,
        numGuests: item.numGuests,
        cabinPrice,
        extrasPrice,
        totalPrice,
        status,
        hadBreakfast: item.hasBreakfast,
        isPaid: item.isPaid,
        observation: item.observations || "nothing entered",
        cabinId: cabin._id,
        guestId: guest._id,
        createdAt: item.created_at,
      };
    });

    await Booking.insertMany(formattedBookings);

    console.log("✅ Bookings seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding bookings:", err.message);
  }
};
