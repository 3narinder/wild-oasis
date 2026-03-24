import { useMutation } from "@tanstack/react-query";
import { createAdmin as createAdminApi } from "../../services/apiAuth.js";
import toast from "react-hot-toast";

export const useCreateAdmin = () => {
  const { mutate: createAdmin, isLoading } = useMutation({
    mutationFn: createAdminApi,

    onSuccess: () => {
      toast.success("Admin created successfully");
    },

    onError: (err) => {
      toast.error(err.response?.data?.message || "Something went wrong");
    },
  });

  return { createAdmin, isLoading };
};
