import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser as updateUserApi } from "../../services/apiAuth";

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  const { mutate: updateUserMutate, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, formData }) => updateUserApi({ id, formData }),

    onSuccess: () => {
      toast.success("User updated successfully");

      queryClient.invalidateQueries({ queryKey: ["user"] });
    },

    onError: (err) => {
      toast.error(err.response?.data?.message || "Update failed");
    },
  });

  return { updateUserMutate, isUpdating };
};
