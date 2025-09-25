import { internalApi } from '@/lib/http';

export const login = async (email: string, password: string) => {
    try {
        const response = await internalApi.post('/api/auth/login', {
            email,
            password,
        });

        if (response.status === 200) {
            localStorage.setItem('access_token', response.data.access_token);
        }

        return response.data;
    } catch (error: any) {
        const errorData = error.response?.data || {};
        throw {
            response: { data: errorData },
            message: errorData?.message || 'Erro ao realizar login'
        };
    }
};