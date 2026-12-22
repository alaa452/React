import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import authAxiosInstance from "../api/authAxiosInstance";
import i18n from "../i18next";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

function useRemoveFromCart() {
  const query = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (cartItemId) => {
      return authAxiosInstance.delete(`/Carts/${cartItemId}`);
    },
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["cart", i18n.language] });
      toast.success(t("Product removed from cart"));
    },
    onError: () => {
      toast.error(t("Failed to remove product from cart"));
    },        
  });
}

export default useRemoveFromCart;
