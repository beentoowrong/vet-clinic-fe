import api from "@/services/api";

export type BreedSpecies = {
  id: number;
  name: string;
};

export type Breed = {
  id: number;
  name: string;
  speciesId: number;
  species: BreedSpecies;
};

type BreedRequest = {
  name: string;
  speciesId: number;
};

export const breedList = async (speciesId:number, token: string): Promise<Breed[]> => {
    const response = await api.get('/breeds', {
        params: {
            speciesId
        },
        headers: {
            'Accept': 'application/json',
            'Authorization': token
        }
    })   
    
    return response.data
}