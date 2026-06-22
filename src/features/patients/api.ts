import { apiFetch } from '../../lib/apiClient';
import type { CreatePatientInput, GetPatientsParams, Patient } from './types';

export function createPatient(data: CreatePatientInput) {
  const formData = new FormData();
  formData.append('fullName', data.fullName);
  formData.append('email', data.email);
  formData.append('phoneNumber', data.phoneNumber);
  formData.append('documentPhoto', data.documentPhoto);

  return apiFetch<Patient>('/patients', {
    method: 'POST',
    body: formData,
  });
}

export function getPatients(params: GetPatientsParams = {}) {
  const query = new URLSearchParams();
  if (params.limit !== undefined) query.set('limit', String(params.limit));
  if (params.offset !== undefined) query.set('offset', String(params.offset));

  const queryString = query.toString();
  return apiFetch<Patient[]>(`/patients${queryString ? `?${queryString}` : ''}`);
}
