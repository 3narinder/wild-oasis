import api from "../utils/axios";

export const createAdmin = async (formData) => {
  const res = await api.post("/users/create-admin", formData);
  return res.data;
};

export const login = async ({ email, password }) => {
  const res = await api.post("/users/login", {
    email,
    password,
  });

  return res.data;
};

export const getUser = async ({ id }) => {
  const { data: session } = await api.get(`/users/${id}`);

  return session;
};

export const getMe = async () => {
  const res = await api.get("/users/me");
  return res.data;
};

export const logout = async () => {
  await api.post("/users/logout");
};

export const updateUser = async ({ id, formData }) => {
  const res = await api.patch(`/users/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};
