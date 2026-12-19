import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import axiosInstance from "../api/axiosInstance";

function useHome(limit = 10, sectionLimit = 8) {
  const { i18n } = useTranslation();
  const language = i18n.language?.startsWith("en") ? "en" : "ar";

  const getHome = async () => {
    const response = await axiosInstance.get("/Home", {
      params: { limit, sectionLimit },
    });

    const data = response.data;
    const home =  data?.response ?? {};

    return home;
  };

  return useQuery({
    queryKey: ["home", language, limit, sectionLimit],
    queryFn: getHome,
    staleTime: 1000 * 60 * 5,
  });
}

export default useHome;
