import api from "@/services/api"

export const getOwner = (page = 1, limit = 100) => {
    const response = api.get('/users', {params: { role: 'OWNER', page, limit}})
    return response
}