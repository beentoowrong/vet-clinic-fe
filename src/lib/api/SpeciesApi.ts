import api from "@/services/api";

export type Species = {
  id: number;
  name: string;
};

type SpeciesRequest = {
  name: string;  
};

export const speciesList = async (token: string): Promise<Species[]> => {
    const response = await api.get<Species[]>('/species', {
        headers: {
            'Accept': 'application/json',
            'Authorization': token
        }
    })    

    return response.data
}