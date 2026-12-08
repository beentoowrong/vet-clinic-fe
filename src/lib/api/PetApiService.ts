import api from '@/services/api'
import type { PetCreateRequest } from '../../types/pet'

export const petListByUser = async(token: string) => {
    return await api.get('/pets', {
        headers: {
            'Authorization': token
        }
    })
}


export const petCreate = async (
  token: string,
  data: PetCreateRequest
) => {
  return await api.post('/pets', data, {
    headers: {
      'Authorization': token
    },
  })
}