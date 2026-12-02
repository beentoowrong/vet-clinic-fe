export enum ServiceType {
  IN_CLINIC = 'IN_CLINIC',
  HOME_VISIT = 'HOME_VISIT',
  TELECONSULTATION = 'TELECONSULTATION'
}

export interface AppointmentRequest {
  petId: number
  doctorId: number
  serviceType: ServiceType
  appointmentDate: string
  appointmentTime: string
  complaint: string
}