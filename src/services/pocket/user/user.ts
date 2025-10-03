import { pocketApi } from "@/lib/http";

interface User {
    id: number;
    cpf: string;
    active: boolean;
    name: string;
    last_name: string;
    email: string;
    nome: string;
    protected: boolean;
    sexo: string;
    telefone: string;
    user_type: string;
    permissions: [];
    roles: [];
    roles_permissions: [];
    created_at: string;
}

export const getUser = async () => {
    const response = await pocketApi.get('/api/admin/me');
    return response.data as User;
};

export const createUser = async (user: any) => {
    const response = await pocketApi.post('/api/admin/user', user);
    return response.data;
};
