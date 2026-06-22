export interface Patient {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  documentPhoto: string;
}

export interface GetPatientsParams {
  limit?: number;
  offset?: number;
}

export interface CreatePatientInput {
  fullName: string;
  email: string;
  phoneNumber: string;
  documentPhoto: File;
}
