import authAxiosInstance from "../api/authAxiosInstance";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

function useCheckout() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ paymentMethod }) => {
      return await authAxiosInstance.post("/Checkouts", {
        paymentMethod,
      });
    },

    onSuccess: (response, { paymentMethod }) => {
      if (response?.data?.url) {
        window.location.href = response.data.url;
        return;
      }

      if (paymentMethod === "cash") {
        queryClient.invalidateQueries({
          queryKey: ["cart"],
        });

        queryClient.invalidateQueries({
          queryKey: ["profile-orders"],
        });

        toast.success(t("Order placed successfully"));

        navigate("/profile/orders", {
          replace: true,
        });
      } else {
        toast.error(t("Payment link not available"));
      }
    },

    onError: () => {
      toast.error(t("Checkout failed"));
    },
  });
}

export default useCheckout;
