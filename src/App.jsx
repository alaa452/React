import React, { useEffect } from 'react'
import router from './router'
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './i18next';
import { useTranslation } from 'react-i18next';
import { ThemeProvider } from '@emotion/react';
import { CssBaseline } from '@mui/material';
import useThemeStore from './store/useThemeStore';
import getTheme from './theme';
import { Toaster } from "sonner";

const queryClient = new QueryClient();

export default function App() {

  const { i18n } = useTranslation();
  const mode = useThemeStore((state) => state.theme);

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
  }, [i18n.language]);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={getTheme(mode)}>

          <CssBaseline />

          <Toaster richColors theme={mode} position="top-center" />

          <RouterProvider router={router} />

        </ThemeProvider>
      </QueryClientProvider>
    </>
  )
}