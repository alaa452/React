import axios from "axios";
import i18n from "../i18next";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_BURL}`,
  headers: {
    "Accept-Language": i18n.language?.startsWith("ar") ? "ar" : "en",
  },
});
axiosInstance.interceptors.request.use((config) => {
  config.headers["Accept-Language"] = i18n.language?.startsWith("ar") ? "ar" : "en";
  return config;
});

export default axiosInstance;
