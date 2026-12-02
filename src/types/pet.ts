export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE'
}

export interface PetCreateRequest {
  ownerId: number
  name: string
  speciesId: number
  breedId: number
  gender: Gender
  age: number
  weightkg: number
  specialMarks: string
  isSterilized: boolean
}