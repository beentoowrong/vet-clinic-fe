export type UserRole = 'OWNER' | 'DOCTOR' | 'ADMIN' | 'SUPER_ADMIN'

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: UserRole;
} 

export interface UserLoginRequest {
    email: string;
    password: string;
};

export interface UserRegisterRequest extends UserLoginRequest{
    name: string;
    phoneNumber: string;
    address: string;
};
