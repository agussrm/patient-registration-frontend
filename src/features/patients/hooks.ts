import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as patientsApi from './api';
import type { CreatePatientInput, GetPatientsParams } from './types';
import { PAGE_SIZE } from './constants';


const patientKeys = {
  all: ['patients'] as const,
  list: (params: GetPatientsParams) => [...patientKeys.all, 'list', params] as const,
  infiniteList: () => [...patientKeys.all, 'infinite'] as const,
};

export function usePatients(params: GetPatientsParams = {}) {
  return useQuery({
    queryKey: patientKeys.list(params),
    queryFn: () => patientsApi.getPatients(params),
  });
}

export function useInfinitePatients() {
  return useInfiniteQuery({
    queryKey: patientKeys.infiniteList(),
    queryFn: ({ pageParam }) => patientsApi.getPatients({ limit: PAGE_SIZE, offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < PAGE_SIZE ? undefined : allPages.length * PAGE_SIZE,
  });
}

export function useCreatePatient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePatientInput) => patientsApi.createPatient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: patientKeys.all });
    },
  });
}
