import api from "../utils/axios";
import { PAGE_SIZE } from "../utils/constants";
// import { getToday } from "../utils/helpers";

export async function getBookings({ status, sortBy, page }) {
  const { data } = await api.get("/bookings", {
    params: {
      status,
      sortBy,
      page,
      limit: PAGE_SIZE,
    },
  });

  return data;
}

export async function getBooking(id) {
  const { data } = await api.get(`/bookings/${id}`);

  return data;
}

export async function updateBooking(id, updatedBooking) {
  const { data } = await api.patch(`/bookings/${id}`, updatedBooking);

  return data;
}

export async function deleteBooking(id) {
  const { data } = await api.delete(`/bookings/${id}`);
  return data;
}

// Returns all STAYS that are were created after the given date
export const fetchStaysAfterDate = async (last = 7) => {
  const { data } = await api.get(`/bookings/stays-after-date?last=${last}`);
  return data;
};

// // Activity means that there is a check in or a check out today
export async function getTodayActivity() {
  const { data } = await api.get(`/bookings/today-activity`);
  return data;
}
