import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { AxiosRequestHeaders } from "axios";
import { pocketApi } from "@/lib/http";

pocketApi.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers = config.headers ?? {} as AxiosRequestHeaders;
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

pocketApi.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
        if (error.response?.status === 401 && typeof window !== 'undefined') {
            localStorage.removeItem('access_token');
            window.location.href = '/';
        }
        return Promise.reject(error);
    },
);

export default pocketApi;

export type HttpError = AxiosError & { message: string };