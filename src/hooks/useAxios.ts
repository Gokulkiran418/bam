'use client';
import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { getCookie } from '@/actions/Cookies';
import { useState } from 'react';

interface UseAxiosResponse<T> {
  data: T | null;
  loading: boolean;
  error: AxiosError | null;
  execute: (newConfig?: AxiosRequestConfig) => Promise<T | undefined>;
}

function useAxios<T = any>(config: AxiosRequestConfig): UseAxiosResponse<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<AxiosError | null>(null);

  const execute = async (newConfig?: AxiosRequestConfig): Promise<T | undefined> => {
    try {
      setLoading(true);
      setError(null);
      
      const currentConfig = newConfig || config;      
      const token = await getCookie('jwt');
      
      const configWithAuth = {
        ...currentConfig,
        headers: {
          ...currentConfig.headers,
          ...(token && { Authorization: `Bearer ${token}` })
        }
      };

      const response: AxiosResponse<T> = await axios(configWithAuth);
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(err as AxiosError);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export default useAxios;