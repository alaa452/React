import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import axiosInstance from "../api/axiosInstance";

function useCategories(enabled = true) {
  const { i18n } = useTranslation();
  const token = localStorage.getItem("accessToken");

  const getCategories = async () => {
    const response = await axiosInstance.get("/Categories", {
      params: {
        page: 1,
        limit: 100,
      },
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    return response.data;
  };

  return useQuery({
    queryKey: ["categories", i18n.language],
    queryFn: getCategories,
    enabled: enabled,
    staleTime: 1000 * 60 * 5,
  });
}

export default useCategories;