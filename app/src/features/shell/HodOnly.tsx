// Pages under /hod: a teacher is sent back to /enseignant. The API refuses HOD actions anyway.
import { Redirect, Slot } from 'expo-router';

import { useDepartments } from '../departments/DepartmentProvider';

export function HodOnly() {
  const { active } = useDepartments();
  if (active?.role !== 'hod') return <Redirect href="/enseignant" />;
  return <Slot />;
}
