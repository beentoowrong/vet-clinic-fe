type UserRegisterRequest = {
    name: string;
    email: string;
    password: string;
    phoneNumber: string;
    address: string;
};

type UserLoginRequest = {
    email: string;
    password: string;
};

export const userRegister = async ({
    name,
    email,
    password,
    phoneNumber,
    address
}: UserRegisterRequest) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name,
            email,
            password,
            phoneNumber,
            address
        }),
    });
};

export const UserLogin = async ({
    email,
    password
}: UserLoginRequest) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({

            email,
            password
        }),
    });
}