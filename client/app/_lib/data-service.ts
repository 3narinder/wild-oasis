import { eachDayOfInterval } from "date-fns";
import { Cabin } from "./types";

const URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

//? ********** GET************

export const getCabins = async function () {
  try {
    const res = await fetch(`${URL}/cabins`, { cache: "no-store" });
    if (!res.ok) return [];

    const cabins: Cabin[] = await res.json();
    return cabins;
  } catch {
    return [];
  }
};

export async function getCabin(id: string) {
  try {
    const res = await fetch(`${URL}/cabins/${id}`, { cache: "no-store" });

    if (!res.ok) {
      return null;
    }

    const cabin: Cabin = await res.json();
    return cabin;
  } catch {
    return null;
  }
}

export async function getCabinPrice(_id) {
  void _id;
}

// Guests are uniquely identified by their email address
export async function getGuest(_email) {
  void _email;
}

export async function getBooking(_id) {
  void _id;
}

export async function getBookings(_guestId) {
  void _guestId;
}

export async function getBookedDatesByCabinId(cabinId) {
  let today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  today = today.toISOString();

  // Getting all bookings
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("cabinId", cabinId)
    .or(`startDate.gte.${today},status.eq.checked-in`);

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  // Converting to actual dates to be displayed in the date picker
  const bookedDates = data
    .map((booking) => {
      return eachDayOfInterval({
        start: new Date(booking.startDate),
        end: new Date(booking.endDate),
      });
    })
    .flat();

  return bookedDates;
}

export async function getSettings() {
  if (error) {
    console.error(error);
    throw new Error("Settings could not be loaded");
  }
}

export async function getCountries() {
  try {
    const res = await fetch("https://restcountries.com/v2/all?fields=name,flag", {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const countries = await res.json();
    return Array.isArray(countries) ? countries : [];
  } catch {
    return [];
  }
}

//? ************ CREATE ************

export async function createGuest(_newGuest) {
  void _newGuest;
}

export async function createBooking(_newBooking) {
  void _newBooking;
}

//? ************ UPDATE ************

// The updatedFields is an object which should ONLY contain the updated data
export async function updateGuest(_id, _updatedFields) {
  void _id;
  void _updatedFields;
}

export async function updateBooking(_id, _updatedFields) {
  void _id;
  void _updatedFields;
}

//? ************ DELETE ************
export async function deleteBooking(_id) {
  void _id;
}
