import api from '@/services/api'
import type { UserLoginRequest, UserRegisterRequest } from '../../types/auth'
import { useUserStore } from '@/stores/user.store'

export const userRegister = async(data: UserRegisterRequest) => {
    const response =  await api.post('/auth/register', data)
    return response.data
}

export const UserLogin = async(data: UserLoginRequest) => {
    const response = await api.post('/auth/login', data)
    return response.data
}