import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";

import useAuthStore from "../../store/useAuthStore";
import useCart from "../../hook/useCart";

import { useTranslation } from "react-i18next";
import i18n from "../../i18next";

import {
  Box,
  Button,
  Container,
  IconButton,
  TextField,
  Typography,
  Badge,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LightModeIcon from "@mui/icons-material/LightMode";
import LanguageIcon from "@mui/icons-material/Language";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import "./navbar.css";

export default function Navbar({ mode, handleTheme }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [openMenu, setOpenMenu] = useState(false);

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const { data } = useCart();

  const cartCount =
    data?.items?.reduce((total, item) => {
      return total + Number(item.count);
    }, 0) || 0;

  const { t } = useTranslation();

  const handleLogout = () => {
    logout();

    toast.success(t("Logout successful"));

    navigate("/login");
    setOpenMenu(false);
  };

  const handleLanguage = () => {
    const newLanguage = i18n.language === "en" ? "ar" : "en";

    i18n.changeLanguage(newLanguage);

    document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";

    document.documentElement.lang = newLanguage;
  };

  const linkStyle = {
    textDecoration: "none",
    color: "text.secondary",
    fontSize: "14px",
    fontWeight: 500,
  };

  const iconStyle = {
    color: "text.secondary",

    "&:hover": {
      color: "primary.main",
      backgroundColor: "transparent",
    },
  };

  const isActive = (path) => {
    return location.pathname === path ? "nav-link active" : "nav-link";
  };

  return (
    <Box
      component="nav"
      sx={{
        width: "100%",
        borderBottom: "1px solid",
        borderColor: "divider",
        position: "fixed",
        top: 0,
        zIndex: 1000,
        backdropFilter: "blur(20px)",
        backgroundColor: "background.paper",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            py: 2,
          }}
        >
          {/* Logo */}

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: {
                xs: "20px",
                md: "24px",
              },
              color: "primary.main",
            }}
          >
            {t("KnowledgeShop")}
          </Typography>

          {/* Desktop Links */}

          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              alignItems: "center",
              gap: "24px",
            }}
          >
            <Box
              component={Link}
              to="/"
              sx={linkStyle}
              className={isActive("/")}
            >
              {t("Home")}
            </Box>

            <Box
              component={Link}
              to="/shop"
              sx={linkStyle}
              className={isActive("/shop")}
            >
              {t("Shop")}
            </Box>

            {token ? (
              <Button
                onClick={handleLogout}
                sx={{
                  ...linkStyle,
                  textTransform: "none",
                  padding: 0,
                }}
              >
                {t("Logout")}
              </Button>
            ) : (
              <>
                <Box
                  component={Link}
                  to="/login"
                  sx={linkStyle}
                  className={isActive("/login")}
                >
                  {t("Login")}
                </Box>

                <Box
                  component={Link}
                  to="/register"
                  sx={linkStyle}
                  className={isActive("/register")}
                >
                  {t("Register")}
                </Box>
              </>
            )}
          </Box>

          {/* Desktop Icons */}

          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              alignItems: "center",
              gap: 1,
            }}
          >
            {/* Dark Mode */}

            <IconButton onClick={handleTheme} sx={iconStyle}>
              {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>

            {/* Language */}

            <IconButton onClick={handleLanguage} sx={iconStyle}>
              <LanguageIcon />
            </IconButton>

            {/* Cart */}

            {token && (
              <IconButton
                component={Link}
                to="/cart"
                aria-label={t("Cart")}
                sx={iconStyle}
              >
                <Badge badgeContent={cartCount} color="error" showZero>
                  <ShoppingCartOutlinedIcon />
                </Badge>
              </IconButton>
            )}

            {/* Profile */}

            {token && (
              <IconButton
                component={Link}
                to="/profile"
                aria-label={t("Profile")}
                sx={iconStyle}
              >
                <AccountCircleIcon />
              </IconButton>
            )}
          </Box>

          {/* Mobile Icons */}

          <Box
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },
              alignItems: "center",
              gap: 1,
            }}
          >
            {/* Mobile Cart */}

            {token && (
              <IconButton
                component={Link}
                to="/cart"
                aria-label={t("Cart")}
                onClick={() => setOpenMenu(false)}
                sx={{ color: "text.primary" }}
              >
                <Badge badgeContent={cartCount} color="error" showZero>
                  <ShoppingCartOutlinedIcon />
                </Badge>
              </IconButton>
            )}

            {/* Mobile Menu Button */}

            <IconButton
              onClick={() => setOpenMenu(!openMenu)}
              sx={{ color: "text.primary" }}
            >
              {openMenu ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Box>
        </Box>

        {/* Mobile Menu */}

        <Box
          sx={{
            display: {
              xs: openMenu ? "flex" : "none",
              md: "none",
            },

            flexDirection: "column",
            gap: 2,

            position: "absolute",
            top: "100%",
            left: 0,

            maxHeight: "80dvh",
            overflowY: "auto",

            width: "100%",

            backgroundColor: "background.paper",

            padding: 3,

            boxShadow: "0 10px 20px rgba(0,0,0,.1)",

            zIndex: 100,
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={linkStyle}
            onClick={() => setOpenMenu(false)}
          >
            {t("Home")}
          </Box>

          <Box
            component={Link}
            to="/shop"
            sx={linkStyle}
            onClick={() => setOpenMenu(false)}
          >
            {t("Shop")}
          </Box>

          {token ? (
            <>
              <Box
                component={Link}
                to="/profile"
                sx={linkStyle}
                onClick={() => setOpenMenu(false)}
              >
                {t("Profile")}
              </Box>

              <Button
                onClick={handleLogout}
                sx={{
                  justifyContent: "flex-start",
                  padding: 0,
                  color: "text.secondary",
                  textTransform: "none",
                }}
              >
                {t("Logout")}
              </Button>
            </>
          ) : (
            <>
              <Box
                component={Link}
                to="/login"
                sx={linkStyle}
                onClick={() => setOpenMenu(false)}
              >
                {t("Login")}
              </Box>

              <Box
                component={Link}
                to="/register"
                sx={linkStyle}
                onClick={() => setOpenMenu(false)}
              >
                {t("Register")}
              </Box>
            </>
          )}

          {/* Mobile Theme + Language */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <IconButton onClick={handleTheme} sx={iconStyle}>
              {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>

            <IconButton onClick={handleLanguage} sx={iconStyle}>
              <LanguageIcon />
            </IconButton>
          </Box>

          <TextField
            placeholder={t("Search products")}
            size="small"
            fullWidth
          />
        </Box>
      </Container>
    </Box>
  );
}
