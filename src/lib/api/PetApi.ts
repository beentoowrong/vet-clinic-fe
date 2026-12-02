import type { PetCreateRequest } from '../../types/pet'

export const petListByUser = async(token: string) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/pets`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
}


export const petCreate = async (
  token: string,
  data: PetCreateRequest
) => {
  return await fetch(`${import.meta.env.VITE_API_PATH}/pets`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
}