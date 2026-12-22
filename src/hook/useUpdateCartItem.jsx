import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import authAxiosInstance from "../api/authAxiosInstance";
import i18n from "../i18next";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

function useUpdateCartItem() {
  const queryClient = useQueryClient(); //cash
  const { t } = useTranslation();

  return useMutation({
    mutationFn: async ({ productId, count }) => {
      await authAxiosInstance.patch(`/Carts/${productId}`, {
        count,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", i18n.language] }); //refetch the cart data after updating the item count
      toast.success(t("Quantity updated successfully"));
    },
    onError: () => {
      toast.error(t("Failed to update quantity"));
    },
  });
}

export default useUpdateCartItem;
