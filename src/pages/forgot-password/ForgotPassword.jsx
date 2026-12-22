import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Link,
  TextField,
  Typography,
} from "@mui/material";

import axios from "axios";
import { Link as RouterLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

function ForgotPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (email.trim() === "") {
      setErrorMessage("Please enter your email address.");
      return;
    }

    try {
      setIsSubmitting(true);

      await axios.post(`${import.meta.env.VITE_BURL}/auth/Account/SendCode`, {
        email: email,
      });

      toast.success(t("Reset code sent"));

      navigate("/reset-password", {
        state: {
          email: email,
        },
      });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Something went wrong. Please try again.";

      setErrorMessage(message);

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        minHeight: "calc(100vh - 70px)",
        mt: "70px",

        py: {
          xs: "40px",
          md: "70px",
        },

        backgroundColor: "background.default",

        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            width: "100%",
            maxWidth: "460px",
            mx: "auto",

            p: {
              xs: "24px",
              sm: "40px",
            },

            backgroundColor: "background.paper",

            border: "1px solid",
            borderColor: "divider",

            borderRadius: "16px",

            boxShadow: "0 12px 35px rgba(0, 0, 0, 0.08)",
          }}
        >
          {/* Header */}

          <Box
            sx={{
              textAlign: "center",
              mb: "30px",
            }}
          >
            <Typography
              component="h1"
              sx={{
                color: "text.primary",

                fontSize: {
                  xs: "27px",
                  sm: "32px",
                },

                fontWeight: 700,
              }}
            >
              Forgot Password?
            </Typography>

            <Typography
              sx={{
                mt: "10px",
                color: "text.secondary",
                fontSize: "15px",
                lineHeight: "23px",
              }}
            >
              Enter your email address and we will send you instructions to
              reset your password.
            </Typography>
          </Box>

          {/* Error Message */}

          {errorMessage && (
            <Alert
              severity="error"
              sx={{
                mb: "20px",
                borderRadius: "8px",
                fontSize: "14px",
              }}
            >
              {errorMessage}
            </Alert>
          )}

          {/* Success Message */}

          {successMessage && (
            <Alert
              severity="success"
              sx={{
                mb: "20px",
                borderRadius: "8px",
                fontSize: "14px",
              }}
            >
              {successMessage}
            </Alert>
          )}

          {/* Form */}

          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <TextField
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              fullWidth
              sx={(theme) => ({
                "& .MuiOutlinedInput-root": {
                  height: "52px",
                  borderRadius: "8px",

                  "&.Mui-focused fieldset": {
                    borderColor:
                      theme.palette.mode === "dark"
                        ? "#90CAF9"
                        : theme.palette.primary.main,
                  },
                },

                "& .MuiInputLabel-root.Mui-focused": {
                  color:
                    theme.palette.mode === "dark"
                      ? "#90CAF9"
                      : theme.palette.primary.main,
                },
              })}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isSubmitting}
              sx={{
                height: "50px",
                borderRadius: "8px",

                backgroundColor: "primary.main",
                color: "primary.contrastText",

                textTransform: "none",
                fontSize: "16px",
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
              {isSubmitting ? (
                <CircularProgress size={23} color="inherit" />
              ) : (
                "Send Reset Link"
              )}
            </Button>
          </Box>

          {/* Back to Login */}

          <Typography
            sx={{
              mt: "28px",
              textAlign: "center",
              color: "text.secondary",
              fontSize: "14px",
            }}
          >
            Remember your password?{" "}
            <Link
              component={RouterLink}
              to="/login"
              underline="none"
              sx={(theme) => ({
                color:
                  theme.palette.mode === "dark"
                    ? "#90CAF9"
                    : theme.palette.primary.main,

                fontWeight: 600,

                "&:hover": {
                  textDecoration: "underline",
                },
              })}
            >
              Back to Login
            </Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default ForgotPassword;
