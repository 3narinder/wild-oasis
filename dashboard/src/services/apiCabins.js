import api from "../utils/axios";

export async function getCabins({ discount, sortBy }) {
  try {
    const { data } = await api.get(
      `/cabins?discount=${discount}&sortBy=${sortBy}`,
    );
    return data;
  } catch (error) {
    const message =
      error.response?.data?.msg || error.message || "Something went wrong";
    throw new Error(message);
  }
}

export async function getCabin(id) {
  const { data } = await api.get(`/cabins/${id}`);

  return data;
}

export async function createCabin(newCabin) {
  const { data } = await api.post(`/cabins`, newCabin);
  return data;
}

export async function updateCabin(id, updatedCabin) {
  const { data } = await api.patch(`/cabins/${id}`, updatedCabin);
  return data;
}

export async function deleteCabin(id) {
  try {
    const { data } = await api.delete(`/cabins/${id}`);
    return data;
  } catch (error) {
    const message =
      error.response?.data?.msg || error.message || "Something went wrong";
    throw new Error(message);
  }
}
