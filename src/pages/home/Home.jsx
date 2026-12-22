import { useState } from "react";
import { Link } from "react-router-dom";
import useHome from "../../hook/useHome";
import Categories from "../../component/categories/Categories";
import Products from "../../component/products/Products";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  Box,
  Button,
  ButtonBase,
  Container,
  Grid,
  Typography,
  Skeleton,
} from "@mui/material";

import { useTranslation } from "react-i18next";

import homeImage from "../../image/homeImage.png";
import deliveryIcon from "../../image/deliveryIcon.png";
import paymentIcon from "../../image/paymentIcon.png";
import returnIcon from "../../image/returnIcon.png";
import supportCustomerIcon from "../../image/supportCustomerIcon.png";

export default function Home() {
  const { t } = useTranslation();
  const { data, isLoading, isError, refetch } = useHome(4, 4);
  const [bannerIndex, setBannerIndex] = useState(0);

  const banners = data?.banners ?? [];
  const categories = data?.categories ?? [];
  const deals = data?.deals ?? [];
  const newArrivals = data?.newArrivals ?? [];
  const bestSellers = data?.bestSellers ?? [];
  const topRated = data?.topRated ?? [];
  const categorySections = data?.categorySections ?? [];

  const banner = banners[bannerIndex % banners.length];
  const bannerLink =
    banner?.linkType === "Category" && banner.linkValue != null
      ? `/shop?categoryId=${banner.linkValue}`
      : "/shop";

  const dealsCount = deals.length;
  let maxDiscount = 0;
  deals.forEach((product) => {
    if (Number(product.discount) > maxDiscount) {
      maxDiscount = Number(product.discount);
    }
  });

  const handleNextBanner = () => {
    if (banners.length > 0) {
      setBannerIndex((bannerIndex + 1) % banners.length);
    }
  };

  const handlePreviousBanner = () => {
    if (banners.length > 0) {
      setBannerIndex((bannerIndex - 1 + banners.length) % banners.length);
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="xl" sx={{ mt: "90px", mb: 5 }}>
        {/* Banner Skeleton */}

        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            height: { xs: 250, md: 400 },
            mb: 4,
          }}
        />

        {/* Categories Skeleton */}

        <Skeleton width="25%" height={40} />

        <Grid container spacing={2} sx={{ mb: 4 }}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Grid key={item} size={{ xs: 6, sm: 4, md: 2 }}>
              <Skeleton variant="rounded" height={150} animation="wave" />
            </Grid>
          ))}
        </Grid>

        {/* Products Skeleton */}

        <Skeleton width="25%" height={40} />

        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((item) => (
            <Grid key={item} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Skeleton variant="rounded" height={240} animation="wave" />

              <Skeleton width="80%" height={30} />
              <Skeleton width="50%" height={25} />
              <Skeleton width="35%" height={40} />
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  if (isError) {
    return (
      <Box sx={{ textAlign: "center", pt: "120px", pb: 5 }}>
        <Typography color="error">{t("Failed to load home")}</Typography>
        <Button onClick={() => refetch()}>{t("Try Again")}</Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Container maxWidth="xl">
        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 4,
              mt: "90px",
              py: 4,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                width: { xs: "100%", md: "50%" },
              }}
            >
              <Typography sx={{ color: "#004AC6", fontWeight: 600 }}>
                {t("New Season Arrivals")}
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "30px", md: "40px" },
                  color: "text.primary",
                }}
              >
                {banner?.title || t("Everything You Need")}
              </Typography>
              <Typography color="text.secondary" fontSize="18px">
                {banner?.subtitle || t("Home Description")}
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                <Button
                  variant="contained"
                  component={Link}
                  to={bannerLink}
                  sx={{ bgcolor: "#004AC6", textTransform: "none" }}
                >
                  {t("Shop Now")}
                </Button>
                <Button
                  variant="outlined"
                  onClick={() =>
                    document
                      .getElementById("categories")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  sx={{ textTransform: "none" }}
                >
                  {t("Explore Categories")}
                </Button>
              </Box>
            </Box>

            <Box sx={{ width: { xs: "100%", md: "50%" } }}>
              <ButtonBase
                component={Link}
                to={bannerLink}
                sx={{
                  width: "100%",
                  display: "block",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <Box
                  component="img"
                  src={banner?.image || homeImage}
                  alt={banner?.title || t("Home")}
                  sx={{
                    display: "block",
                    width: "100%",
                    maxHeight: "546px",
                    objectFit: "contain",
                  }}
                />
              </ButtonBase>
              {banners.length > 1 && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Button onClick={handlePreviousBanner}>
                    {t("Previous")}
                  </Button>
                  <Typography>
                    {(bannerIndex % banners.length) + 1} / {banners.length}
                  </Typography>
                  <Button onClick={handleNextBanner}>{t("Next")}</Button>
                </Box>
              )}
            </Box>
          </Box>

          {/* Features */}

          <Box sx={{ marginTop: "32px" }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    padding: "24px",
                    gap: "16px",
                    alignItems: "center",
                  }}
                >
                  <Box component="img" src={deliveryIcon} alt="Delivery Icon" />

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        color: "text.primary",
                        fontSize: "16px",
                      }}
                    >
                      {t("Fast Delivery")}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        fontSize: "14px",
                      }}
                    >
                      {t("Free Shipping")}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    padding: "24px",
                    gap: "16px",
                    alignItems: "center",
                  }}
                >
                  <Box component="img" src={paymentIcon} alt="Payment Icon" />

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        color: "text.primary",
                      }}
                    >
                      {t("Secure Payment")}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        fontSize: "14px",
                      }}
                    >
                      {t("Secure Payment Description")}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    padding: "24px",
                    gap: "16px",
                    alignItems: "center",
                  }}
                >
                  <Box component="img" src={returnIcon} alt="Return Icon" />

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        color: "text.primary",
                      }}
                    >
                      {t("Easy Returns")}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        fontSize: "14px",
                      }}
                    >
                      {t("Returns Description")}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    padding: "24px",
                    gap: "16px",
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={supportCustomerIcon}
                    alt="Support Customer Icon"
                  />

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        color: "text.primary",
                      }}
                    >
                      {t("Customer Support")}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        fontSize: "14px",
                      }}
                    >
                      {t("Customer Support Description")}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Categories */}

          <Box
            id="categories"
            sx={{ marginTop: "32px", scrollMarginTop: "90px" }}
          >
            <Box>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "32px",
                  marginBottom: "16px",
                  lineHeight: "40px",
                  letterSpacing: "0.64px",
                  color: "text.primary",
                }}
              >
                {t("Shop by Categories")}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  fontSize: "16px",
                  lineHeight: "24px",
                }}
              >
                {t("Find exactly what you're looking for")}
              </Typography>
            </Box>
            <Categories homeCategories={categories} />

            {deals.length > 0 && (
              <Box
                sx={{
                  width: "100%",
                  minHeight: {
                    xs: "340px",
                    md: "400px",
                  },

                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",

                  gap: "24px",
                  px: { xs: "20px", md: "48px" },
                  py: { xs: "40px", md: "56px" },

                  background: "linear-gradient(135deg, #004AC6, #003A9E)",
                  borderRadius: "16px",
                  mt: "32px",
                  boxSizing: "border-box",
                  textAlign: "center",
                  color: "#FFFFFF",
                }}
              >
                <Typography
                  sx={{
                    backgroundColor: "#ffffff1f",
                    border: "1px solid #ffffff40",
                    borderRadius: "50px",
                    px: "16px",
                    py: "8px",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "1.5px",
                  }}
                >
                  {t("EXCLUSIVE OFFERS")}
                </Typography>

                {/* Title */}
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: {
                      xs: "26px",
                      sm: "34px",
                      md: "42px",
                    },
                    fontWeight: 700,
                    lineHeight: 1.2,
                  }}
                >
                  {t("Discover Exclusive Deals")}
                </Typography>

                {/* Description */}
                <Typography
                  variant="body1"
                  sx={{
                    color: "#ffffffcc",
                    fontSize: {
                      xs: "14px",
                      md: "16px",
                    },
                    maxWidth: "600px",
                    lineHeight: 1.8,
                  }}
                >
                  {t("Experience premium quality at exceptional prices.")}
                </Typography>

                {/* Deal Statistics */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: {
                      xs: "20px",
                      md: "48px",
                    },
                    my: "8px",
                  }}
                >
                  {/* Available Deals */}
                  <Box>
                    <Typography
                      variant="h3"
                      component="p"
                      sx={{
                        fontSize: { xs: "32px", md: "48px" },
                        fontWeight: 700,
                      }}
                    >
                      {dealsCount}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: "12px",
                        letterSpacing: "1px",
                        color: "rgba(255,255,255,0.8)",
                        mt: "8px",
                      }}
                    >
                      {t("AVAILABLE DEALS")}
                    </Typography>
                  </Box>

                  {/* Vertical Divider */}
                  <Box
                    sx={{
                      width: "1px",
                      height: "64px",
                      backgroundColor: "rgba(255,255,255,0.3)",
                      flexShrink: 0,
                    }}
                  />

                  {/* Maximum Discount */}
                  <Box>
                    <Typography
                      variant="h3"
                      component="p"
                      sx={{
                        fontSize: { xs: "32px", md: "48px" },
                        fontWeight: 700,
                      }}
                    >
                      {maxDiscount}%
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: "12px",
                        letterSpacing: "1px",
                        color: "#ffffffcc",
                        mt: "8px",
                      }}
                    >
                      {t("SAVE UP TO")}
                    </Typography>
                  </Box>
                </Box>

                <ButtonBase
                  onClick={() =>
                    document
                      .getElementById("deals")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#004AC6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",

                    px: "28px",
                    py: "14px",
                    borderRadius: "10px",

                    transition: "all 0.25s ease",

                    "&:hover": {
                      backgroundColor: "#F0F5FF",
                      transform: "translateY(-3px)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.15)",

                      "& .arrow_forward": {
                        transform: "translateX(4px)",
                      },
                    },

                    "&.Mui-focusVisible": {
                      outline: "2px solid white",
                      outlineOffset: "4px",
                    },
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      fontSize: "15px",
                    }}
                  >
                    {t("Explore Deals")}
                  </Typography>

                  <ArrowForwardIcon
                    className="arrow_forward"
                    sx={{
                      fontSize: "20px",
                      transition: "transform 0.25s ease",
                    }}
                  />
                </ButtonBase>
              </Box>
            )}
          </Box>
        </Box>

        {/* Product Sections */}
        {[
          { id: "deals", title: "Deals", products: deals },
          { id: "new-arrivals", title: "New Arrivals", products: newArrivals },
          { id: "best-sellers", title: "Best Sellers", products: bestSellers },
          { id: "top-rated", title: "Top Rated", products: topRated },
        ].map(
          (section) =>
            section.products.length > 0 && (
              <Box
                key={section.id}
                id={section.id}
                sx={{ mt: 6, scrollMarginTop: "90px" }}
              >
                <Typography
                  variant="h2"
                  sx={{ fontSize: "28px", fontWeight: 700, mb: 3 }}
                >
                  {t(section.title)}
                </Typography>
                <Products
                  homeProducts={section.products}
                  showHeader={false}
                  showMoreButton={false}
                  initialLimit={section.products.length}
                />
              </Box>
            ),
        )}

        {/* Category Sections */}
        {categorySections.map(
          (section) =>
            section.products?.length > 0 && (
              <Box key={section.categoryId} sx={{ mt: 6 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  <Typography
                    variant="h2"
                    sx={{ fontSize: "28px", fontWeight: 700 }}
                  >
                    {section.categoryName}
                  </Typography>
                  <Button
                    component={Link}
                    to={`/shop?categoryId=${section.categoryId}`}
                  >
                    {t("View All")}
                  </Button>
                </Box>
                <Products
                  homeProducts={section.products}
                  showHeader={false}
                  showMoreButton={false}
                  initialLimit={section.products.length}
                />
              </Box>
            ),
        )}
        <Box sx={{ pb: 6 }} />
      </Container>
    </Box>
  );
}
