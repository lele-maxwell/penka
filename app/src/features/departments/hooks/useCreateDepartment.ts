import { api } from '@/api';
import { useMutation } from '@/hooks/useMutation';

export const useCreateDepartment = () => useMutation(api.departments.create, ['departments:mine:']);
