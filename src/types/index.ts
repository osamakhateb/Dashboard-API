/* // src/types/index.ts
export interface User {
    id?: number;
    first_name: string;
    last_name: string;
    user_name: string;
    email: string;
    profile_image_url?: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface RegisterData {
    first_name: string;
    last_name: string;
    user_name: string;
    email: string;
    password: string;
    password_confirmation: string;
    profile_image?: File | null;
}

export interface AuthResponse {
    status: string;
    message: string;
    data: {
        user: User;
        token: string;
    };
}

export interface LoginResponse {
    user: User;
    token: string;
}

export interface Item {
    id: number;
    name: string;
    price: number;
    image_url: string;
    created_at: string;
    updated_at: string;
}

export interface ItemsResponse {
    data: Item[];
    current_page?: number;
    last_page?: number;
    per_page?: number;
    total?: number;
}

src/types/index.ts
export interface User {
    id?: number;
    first_name: string;
    last_name: string;
    user_name: string;
    email: string;
    profile_image_url?: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface RegisterData {
    first_name: string;
    last_name: string;
    user_name: string;
    email: string;
    password: string;
    password_confirmation: string;
    profile_image?: File | null;
}

export interface AuthResponse {
    status: string;
    message: string;
    data: {
        user: User;
        token: string;
    };
}

export interface LoginResponse {
    user: User;
    token: string;
}

export interface Item {
    id: number;
    name: string;
    price: number;
    image_url: string;
    created_at: string;
    updated_at: string;
}

export interface ItemsResponse {
    data: Item[];
    current_page?: number;
    last_page?: number;
    per_page?: number;
    total?: number;
}  */