import authAxiosInstance from "../api/authAxiosInstance";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

function useCheckout() {
  const { t } = useTranslation();
  return useMutation({
    mutationFn: async ({ paymentMethod }) => {
      return await authAxiosInstance.post("/Checkouts", { paymentMethod });
    },
    onSuccess: (response, { paymentMethod }) => {
      if (response?.data?.url) {
        window.location.href = response.data.url;
        return;
      }

      if (paymentMethod === "cash") {
        toast.success(t("Order placed successfully"));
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
