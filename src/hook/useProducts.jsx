import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import axiosInstance from '../api/axiosInstance';

function useProducts(categoryId = null, enabled = true,limit = 10, sectionLimit = 8) {
  const { i18n } = useTranslation();

  const getProducts = async () => {
    const response = await axiosInstance.get('/Products', {
      params: { categoryId, limit, sectionLimit },
    });

    return response.data;
  };

  return useQuery({
    queryKey: ['products', i18n.language, categoryId, limit, sectionLimit],
    queryFn: getProducts,
    enabled: enabled,
    staleTime: 1000 * 60 * 5,
  });
}

export default useProducts;
