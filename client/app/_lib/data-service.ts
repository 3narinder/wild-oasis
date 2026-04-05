import { eachDayOfInterval } from "date-fns";
import { Cabin } from "./types";

const URL = " http://localhost:5000/api";

//? ********** GET************

export const getCabins = async function () {
  const res = await fetch(`${URL}/cabins`);
  const cabins: Cabin[] = await res.json();
  return cabins;
};

export async function getCabin(id: string) {
  const res = await fetch(`${URL}/cabins/${id}`);

  if (!res.ok) {
    return null; // 👈 key fix
  }
  const cabin: Cabin = await res.json();
  return cabin;
}

export async function getCabinPrice(id) {}

// Guests are uniquely identified by their email address
export async function getGuest(email) {}

export async function getBooking(id) {}

export async function getBookings(guestId) {}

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
    const res = await fetch(
      "https://restcountries.com/v2/all?fields=name,flag",
    );
    const countries = await res.json();
    return countries;
  } catch {
    throw new Error("Could not fetch countries");
  }
}

//? ************ CREATE ************

export async function createGuest(newGuest) {}

export async function createBooking(newBooking) {}

//? ************ UPDATE ************

// The updatedFields is an object which should ONLY contain the updated data
export async function updateGuest(id, updatedFields) {}

export async function updateBooking(id, updatedFields) {}

//? ************ DELETE ************
export async function deleteBooking(id) {}
