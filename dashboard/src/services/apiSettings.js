import api from "../utils/axios";

export async function getSettings() {
  try {
    const { data } = await api.get(`/settings`);
    return data;
  } catch (error) {
    const message =
      error.response?.data?.msg || error.message || "Something went wrong";
    throw new Error(message);
  }
}

export async function updateSettings(updatedSetting) {
  const { data } = await api.patch(`/settings`, updatedSetting);

  return data;
}
