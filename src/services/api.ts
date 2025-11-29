import axios from 'axios';
import type { AuthResponse, LoginData, RegisterData, LoginResponse, ItemsResponse, Item } from '../types';

const API_BASE_URL = 'https://dashboard-i552.onrender.com/api';

const api = axios.create({
    baseURL: API_BASE_URL
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers.Accept = 'application/json';
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    register: async (userData: RegisterData): Promise<{ data: AuthResponse }> => {
        const formData = new FormData();
        formData.append('first_name', userData.firstName);
        formData.append('last_name', userData.lastName);
        formData.append('user_name', userData.firstName+'_'+userData.lastName);
        formData.append('email', userData.email);
        formData.append('password', userData.password);
        formData.append('password_confirmation', userData.confirmPassword);

        if (userData.profileImage) {
            formData.append('profile_image', userData.profileImage);
        }

        const response = await api.post('/register', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    },

    login: async (credentials: LoginData): Promise<{ data: LoginResponse }> => {
        const formData = new FormData();
        formData.append('email', credentials.email);
        formData.append('password', credentials.password);
        // const jsonData = {
        //     'email': credentials.email,
        //     'passowrd': credentials.password
        // }
        const response = await api.post('/login', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    },

    logout: async (): Promise<any> => {
        const response = await api.post('/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return response;
    },
};

export const itemsAPI = {
    getItems: async (page: number = 1, search: string = ''): Promise<{ data: ItemsResponse }> => {
        const params = new URLSearchParams();
        if (page > 1) params.append('page', page.toString());
        if (search) params.append('search', search);

        const response = await api.get(`/items?${params.toString()}`);
        return response;
    },

    getItem: async (id: number): Promise<{ data: { data: Item } }> => {
        const response = await api.get(`/items/${id}`);
        return response;
    },

    createItem: async (itemData: { name: string; price: number; image: File | null }): Promise<any> => {
        const formData = new FormData();
        formData.append('name', itemData.name);
        formData.append('price', itemData.price.toString());
        if (itemData.image) {
            formData.append('image', itemData.image);
        }

        const response = await api.post('/items', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    },

    updateItem: async (id: number, itemData: { name: string; price: number; image: File | null }): Promise<any> => {
        const formData = new FormData();
        formData.append('name', itemData.name);
        formData.append('price', itemData.price.toString());
        formData.append('_method', 'PUT');
        if (itemData.image) {
            formData.append('image', itemData.image);
        }

        const response = await api.post(`/items/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    },

    deleteItem: async (id: number): Promise<any> => {
        const response = await api.delete(`/items/${id}`);
        return response;
    },
};

export const isAuthenticated = (): boolean => {
    return !!localStorage.getItem('token');
};

export const getCurrentUser = (): any => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

export default api;