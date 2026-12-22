import { Box, Button, ButtonBase, Skeleton, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useCategories from "../../hook/useCategories";
function Categories({
  variant = "default",
  homeCategories = null,
  selectedCategory = null,
  onSelectCategory,
}) {
  const { data, isError, isLoading, error } = useCategories(
    homeCategories === null,
  );
  const navigate = useNavigate();
  const { t } = useTranslation();

  const isShopVariant = variant === "shop";

  if (homeCategories === null && isLoading) {
    return (
      <Box
        sx={{
          display: isShopVariant ? "flex" : "grid",
          flexDirection: "column",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
            lg: "repeat(5, 1fr)",
            xl: "repeat(7, 1fr)",
          },
          gap: "12px",
          width: "100%",
          mt: "24px",
        }}
      >
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Skeleton
            key={item}
            variant="rounded"
            animation="wave"
            height={isShopVariant ? 42 : 180}
            sx={{ borderRadius: "10px" }}
          />
        ))}
      </Box>
    );
  }

  if (homeCategories === null && isError) {
    return (
      <Typography
        color="error"
        sx={{
          mt: "16px",
          fontSize: "14px",
        }}
      >
        {error?.message || "Something went wrong"}
      </Typography>
    );
  }

  const categories = homeCategories ?? data?.response?.data ?? [];

  const handleCategoryClick = (categoryId) => {
    if (isShopVariant) {
      onSelectCategory?.(categoryId);
      return;
    }

    navigate(`/shop?categoryId=${categoryId}`);
  };

  const handleAllClick = () => {
    onSelectCategory?.(null);
  };

  const getButtonStyles = (isSelected = false) => ({
    width: isShopVariant ? "100%" : "auto",

    minWidth: isShopVariant ? "100%" : "110px",

    justifyContent: isShopVariant ? "flex-start" : "center",

    px: "20px",
    py: "10px",

    borderRadius: "10px",
    textTransform: "none",

    fontSize: "15px",
    lineHeight: "20px",
    fontWeight: 500,

    color: isSelected ? "primary.contrastText" : "text.primary",

    backgroundColor: isSelected ? "primary.main" : "background.default",

    border: "1px solid",

    borderColor: isSelected ? "primary.main" : "divider",

    transition:
      "background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.25s ease",

    "&:hover": {
      backgroundColor: "primary.main",
      borderColor: "primary.main",
      color: "primary.contrastText",

      transform: isShopVariant ? "translateX(4px)" : "translateY(-2px)",
    },
  });

  return (
    <Box
      sx={{
        display: isShopVariant ? "flex" : "grid",

        flexDirection: "column",

        gridTemplateColumns: {
          xs: "repeat(2, minmax(0, 1fr))",
          sm: "repeat(3, minmax(0, 1fr))",
          md: "repeat(4, minmax(0, 1fr))",
          lg: "repeat(5, minmax(0, 1fr))",
          xl: "repeat(7, minmax(0, 1fr))",
        },

        gap: isShopVariant ? "12px" : "20px",
        width: "100%",
        mt: "24px",
      }}
    >
      {isShopVariant && (
        <Button
          type="button"
          onClick={handleAllClick}
          sx={getButtonStyles(selectedCategory === null)}
        >
          {t("All")}
        </Button>
      )}

      {categories.map((category) => {
        const isSelected = String(selectedCategory) === String(category.id);

        if (isShopVariant) {
          return (
            <Button
              key={category.id}
              type="button"
              onClick={() => handleCategoryClick(category.id)}
              sx={getButtonStyles(isSelected)}
            >
              {category.name}
            </Button>
          );
        }

        return (
          <ButtonBase
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
              width: "100%",
              minWidth: 0,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "12px",
              overflow: "hidden",
              backgroundColor: "background.paper",
              transition: "all 0.25s ease",

              "&:hover": {
                transform: "translateY(-5px)",
                borderColor: "#004AC6",
                boxShadow: "0 8px 24px rgba(0,0,0,0.08)",

                "& img": {
                  transform: "scale(1.08)",
                },

                "& .category-arrow": {
                  transform: "translateX(4px)",
                  color: "text.primary",
                },
              },
            }}
          >
            <Box
              component="img"
              src={category.image}
              alt={category.name ?? "Category"}
              loading="lazy"
              sx={{
                display: "block",
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "contain",
                backgroundColor: "background.paper",
                padding: "16px",
                boxSizing: "border-box",
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px",
                gap: "8px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "text.primary",
                }}
              >
                {category.name}
                {category.productsCount != null && (
                  <Typography
                    component="span"
                    display="block"
                    color="text.secondary"
                    fontSize="12px"
                  >
                    {category.productsCount} {t("Products")}
                  </Typography>
                )}
              </Typography>
              <ArrowForwardIcon
                className="category-arrow"
                sx={{
                  fontSize: "18px",
                  color: "text.secondary",
                }}
              />
            </Box>
          </ButtonBase>
        );
      })}

      {categories.length === 0 && (
        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "14px",
          }}
        >
          {t("No categories available")}
        </Typography>
      )}
    </Box>
  );
}

export default Categories;
