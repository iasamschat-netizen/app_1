import axios from 'axios';

const baseURLPocket = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:81';

export const pocketApi = axios.create({
    baseURL: baseURLPocket,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
    withCredentials: false,
});

export const internalApi = axios.create({
    baseURL: typeof window !== 'undefined' ? '' : 'http://localhost:3000',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
    withCredentials: true,
});
