import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export const useUpdateCabin = () => {
  const queryClient = useQueryClient();
  const { mutate: updateCabinMutate, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, formData }) => updateCabin(id, formData),
    onSuccess: () => {
      toast.success("Cabin updated successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isUpdating, updateCabinMutate };
};
