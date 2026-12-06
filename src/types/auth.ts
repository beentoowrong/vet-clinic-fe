export interface UserLoginRequest {
    email: string;
    password: string;
};

export interface UserRegisterRequest extends UserLoginRequest{
    name: string;
    phoneNumber: string;
    address: string;
};
