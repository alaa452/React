import { useQuery } from '@tanstack/react-query';
import axios from 'axios'
import React from 'react'
import { useTranslation } from 'react-i18next';
import axiosInstance from '../api/axiosInstance';
import useAuthStore from '../store/useAuthStore';

export default function useProfileOrders() {
    const { i18n } = useTranslation();
    const token = useAuthStore((state) => state.token);

    const getProfileOrders = async() =>{
        const response = await axiosInstance.get('/Profile', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        console.log(response.data);
        return response.data;
    } ;
  return useQuery({
    queryKey: ['profile-orders' , i18n.language,token],
    queryFn: getProfileOrders,
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
  })
}
