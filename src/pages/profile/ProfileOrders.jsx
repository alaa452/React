import {
  Box,
  Typography,
  Skeleton,
  Chip,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import useProfile from "../../hook/useProfile";

function ProfileOrders() {
  const { t } = useTranslation();

  const { data, isLoading, isError } = useProfile();

  if (isLoading) {
    return (
      <Box>
        <Skeleton width="40%" height={40} />

        {[1, 2, 3].map((item) => (
          <Skeleton
            key={item}
            variant="rounded"
            height={130}
            sx={{ mt: 2 }}
          />
        ))}
      </Box>
    );
  }

  if (isError || !Array.isArray(data?.orders)) {
    return (
      <Typography color="error">
        {t("Failed to load orders")}
      </Typography>
    );
  }

  const orders = data.orders;

  return (
    <Box>
      <Typography
        sx={{
          fontSize: "24px",
          fontWeight: 700,
          mb: "8px",
        }}
      >
        {t("My Orders")}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: "28px" }}
      >
        {t("View your previous orders")}
      </Typography>

      {orders.length === 0 ? (
        <Box
          sx={{
            p: "40px",
            textAlign: "center",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "12px",
            backgroundColor: "background.paper",
          }}
        >
          <Typography fontWeight={600}>
            {t("No orders yet")}
          </Typography>

          <Typography color="text.secondary">
            {t("You have not placed any orders yet")}
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {orders.map((order) => (
            <Box
              key={order.id}
              sx={{
                p: "20px",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "12px",
                backgroundColor: "background.paper",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 2,
                  mb: 2,
                }}
              >
                <Typography fontWeight={700}>
                  {t("Order number")} #{order.id}
                </Typography>

                <Chip
                  label={t(order.paymentStatus)}
                  color={
                    order.paymentStatus === "paid"
                      ? "success"
                      : "default"
                  }
                />
              </Box>

              <Typography color="text.secondary">
                {t("Amount paid")}
              </Typography>

              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "primary.main",
                }}
              >
                ${order.amountPaid}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default ProfileOrders;