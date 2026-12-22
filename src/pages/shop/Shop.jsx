import { useState } from "react";

import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  FormControl,
  InputLabel,
  Link as MuiLink,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import FilterListIcon from "@mui/icons-material/FilterList";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Categories from "../../component/categories/Categories";
import Products from "../../component/products/Products";

function Shop() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get("categoryId");

  //useState it lets a component remember a value, and when that value changes, React updates the screen.
  const [selectedCategory, setSelectedCategory] = useState(categoryId);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");
  const [showFilters, setShowFilters] = useState(false);

  const [appliedFilters, setAppliedFilters] = useState({
    minPrice: "",
    maxPrice: "",
    sortBy: "",
    order: "asc",
  });

  // Update the selected category when the URL changes.
  const [previousCategoryId, setPreviousCategoryId] = useState(categoryId);
  if (previousCategoryId !== categoryId) {
    setPreviousCategoryId(categoryId);
    setSelectedCategory(categoryId);
  }

  const minPriceNumber = minPrice === "" ? null : Number(minPrice);
  const maxPriceNumber = maxPrice === "" ? null : Number(maxPrice);

  const isPriceRangeInvalid =
    minPriceNumber !== null &&
    maxPriceNumber !== null &&
    maxPriceNumber < minPriceNumber;

  const handleApplyFilters = () => {
    if (isPriceRangeInvalid) {
      return;
    }

    setAppliedFilters({
      minPrice,
      maxPrice,
      sortBy,
      order,
    });

    setShowFilters(false);
  };

  const handleClearFilters = () => {
    setSearchParams({});
    setSelectedCategory(null);
    setMinPrice("");
    setMaxPrice("");
    setSortBy("");
    setOrder("asc");

    setAppliedFilters({
      minPrice: "",
      maxPrice: "",
      sortBy: "",
      order: "asc",
    });
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);

    setSearchParams(categoryId === null ? {} : { categoryId });
  };

  return (
    <Box
      component="section"
      sx={{
        mt: "90px",
        mb: "80px",
        color: "text.primary",
      }}
    >
      <Container maxWidth="xl">
        {/* Breadcrumb */}

        <Breadcrumbs
          separator={
            <NavigateNextIcon
              sx={{
                fontSize: "16px",
                color: "text.secondary",
              }}
            />
          }
          aria-label="breadcrumb"
          sx={{
            mb: "24px",

            "& .MuiBreadcrumbs-separator": {
              mx: "3px",
            },
          }}
        >
          <MuiLink
            component={RouterLink}
            to="/"
            underline="none"
            sx={{
              color: "text.secondary",
              fontSize: "14px",

              "&:hover": {
                color: "#004AC6",
              },
            }}
          >
            {t("Home")}
          </MuiLink>

          <Typography
            sx={{
              color: "text.primary",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            {t("Shop")}
          </Typography>
        </Breadcrumbs>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: "32px",
            width: "100%",

            flexDirection: {
              xs: "column",
              lg: "row",
            },
          }}
        >
          {/* Filters */}

          <Button
            variant="outlined"
            fullWidth
            startIcon={<FilterListIcon />}
            endIcon={showFilters ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            aria-controls="shop-filters"
            sx={{
              display: {
                xs: "flex",
                lg: "none",
              },
              textTransform: "none",
              justifyContent: "space-between",
              borderRadius: "8px",
              height: "48px",
            }}
          >
            {t("Filters")}
          </Button>

          <Box
            component="aside"
            id="shop-filters"
            sx={{
              width: {
                xs: "100%",
                lg: "360px",
              },

              flexShrink: 0,

              display: {
                xs: showFilters ? "flex" : "none",
                lg: "flex",
              },

              flexDirection: "column",
              gap: "24px",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "12px",
              padding: "24px",
              backgroundColor: "background.paper",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontSize: "16px",
                  fontWeight: 700,
                  lineHeight: "20px",
                  color: "text.primary",
                }}
              >
                {t("Filters")}
              </Typography>

              <Button
                type="button"
                onClick={handleClearFilters}
                sx={{
                  minWidth: "auto",
                  padding: 0,
                  textTransform: "none",
                  color: "#004AC6",
                  fontSize: "13px",
                  fontWeight: 500,

                  "&:hover": {
                    backgroundColor: "transparent",
                    color: "#003B9E",
                  },
                }}
              >
                {t("Clear All")}
              </Button>
            </Box>

            {/* Price */}

            <Box
              sx={{
                display: "grid",

                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(2, minmax(0, 1fr))",
                },

                gap: "12px",
              }}
            >
              <TextField
                id="min-price"
                label={t("Min Price")}
                type="number"
                size="small"
                fullWidth
                value={minPrice}
                onChange={(event) => {
                  const value = event.target.value;

                  if (value === "" || Number(value) >= 0) {
                    setMinPrice(value);
                  }
                }}
                inputProps={{
                  min: 0,
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: "48px",
                    borderRadius: "8px",

                    "&.Mui-focused fieldset": {
                      borderColor: "#004AC6",
                    },
                  },

                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#004AC6",
                  },
                }}
              />

              <TextField
                id="max-price"
                label={t("Max Price")}
                type="number"
                size="small"
                fullWidth
                value={maxPrice}
                onChange={(event) => {
                  const value = event.target.value;

                  if (value === "" || Number(value) >= 0) {
                    setMaxPrice(value);
                  }
                }}
                error={isPriceRangeInvalid}
                helperText={
                  isPriceRangeInvalid
                    ? t("Max price must be greater than min price")
                    : ""
                }
                inputProps={{
                  min: 0,
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: "48px",
                    borderRadius: "8px",

                    "&.Mui-focused fieldset": {
                      borderColor: "#004AC6",
                    },
                  },

                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#004AC6",
                  },

                  "& .MuiFormHelperText-root": {
                    mx: 0,
                    fontSize: "11px",
                  },
                }}
              />
            </Box>

            {/* Sort By */}

            <FormControl
              fullWidth
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "48px",
                  borderRadius: "8px",

                  "&.Mui-focused fieldset": {
                    borderColor: "#004AC6",
                  },
                },

                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#004AC6",
                },
              }}
            >
              <InputLabel id="sort-by-label">{t("Sort By")}</InputLabel>

              <Select
                labelId="sort-by-label"
                id="sort-by"
                value={sortBy}
                label={t("Sort By")}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <MenuItem value="">
                  <em>{t("Default")}</em>
                </MenuItem>

                <MenuItem value="name">{t("Name")}</MenuItem>

                <MenuItem value="price">{t("Price")}</MenuItem>
              </Select>
            </FormControl>

            {/* Order */}

            <FormControl
              fullWidth
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "48px",
                  borderRadius: "8px",

                  "&.Mui-focused fieldset": {
                    borderColor: "#004AC6",
                  },
                },

                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#004AC6",
                },
              }}
            >
              <InputLabel id="order-label">{t("Order")}</InputLabel>

              <Select
                labelId="order-label"
                id="order"
                value={order}
                label={t("Order")}
                onChange={(event) => setOrder(event.target.value)}
              >
                <MenuItem value="asc">{t("Ascending")}</MenuItem>

                <MenuItem value="desc">{t("Descending")}</MenuItem>
              </Select>
            </FormControl>

            <Button
              type="button"
              variant="contained"
              fullWidth
              disabled={isPriceRangeInvalid}
              onClick={handleApplyFilters}
              sx={{
                height: "48px",
                borderRadius: "8px",
                backgroundColor: "primary.main",
                color: "primary.contrastText",
                textTransform: "none",
                fontWeight: 600,
                boxShadow: "none",

                "&:hover": {
                  backgroundColor: "primary.dark",
                  boxShadow: "none",
                },

                "&.Mui-disabled": {
                  backgroundColor: "action.disabledBackground",
                  color: "action.disabled",
                },
              }}
            >
              {t("Apply Filters")}
            </Button>

            {/* Categories */}

            <Box>
              <Typography
                sx={{
                  mb: "12px",
                  color: "text.secondary",
                  fontSize: "14px",
                  lineHeight: "16px",
                  fontWeight: 500,
                }}
              >
                {t("Categories")}
              </Typography>

              <Categories
                variant="shop"
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
              />
            </Box>

            {/* Apply Filters */}
          </Box>

          {/* Products */}

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              minWidth: 0,

              display: "flex",
              flexDirection: "column",
              gap: "32px",
              width: {
                xs: "100%",
                lg: "auto",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Typography
                component="h1"
                sx={{
                  fontSize: {
                    xs: "26px",
                    md: "32px",
                  },

                  lineHeight: {
                    xs: "34px",
                    md: "40px",
                  },

                  fontWeight: 700,
                  color: "text.primary",
                }}
              >
                {t("Explore Our Exclusive Products")}
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  fontSize: "16px",
                  lineHeight: "24px",
                }}
              >
                {t("Shop Description")}
              </Typography>
            </Box>

            <Products
              key={JSON.stringify([categoryId, appliedFilters])}
              showHeader={false}
              initialLimit={10}
              productsPerClick={4}
              showMoreButton
              selectedCategory={categoryId}
              minPrice={appliedFilters.minPrice}
              maxPrice={appliedFilters.maxPrice}
              sortBy={appliedFilters.sortBy}
              order={appliedFilters.order}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Shop;
