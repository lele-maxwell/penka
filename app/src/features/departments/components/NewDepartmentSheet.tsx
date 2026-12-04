// "Créer un autre département": the signed-in person becomes HOD of a new department.
import { useState } from 'react';

import type { NewDepartment } from '@/api';
import { Sheet } from '@/components/feedback/Sheet';
import { useToast } from '@/components/feedback/Toast';
import { LoadingState, Notice } from '@/components/ui';
import { currentSchoolYear, departmentSchema, fieldErrors } from '@/domain/forms';

import { DepartmentFields } from '../../auth/components/DepartmentFields';
import { useSubjects } from '../../auth/hooks/useAuthActions';
import { useCreateDepartment } from '../hooks/useCreateDepartment';

type Props = { visible: boolean; onClose: () => void; onCreated: (departmentId: string) => void };

const empty = (): NewDepartment => ({
  schoolName: '',
  town: '',
  subjectId: 'svteehb',
  schoolYear: currentSchoolYear(),
});

export function NewDepartmentSheet({ visible, onClose, onCreated }: Props) {
  const subjects = useSubjects();
  const create = useCreateDepartment();
  const toast = useToast();
  const [value, setValue] = useState(empty);
  const [showErrors, setShowErrors] = useState(false);
  const errors = fieldErrors(departmentSchema, value);

  const save = async () => {
    if (Object.keys(errors).length) return setShowErrors(true);
    const dep = await create.run(value);
    if (!dep) return;
    toast.show('Département créé. Les fiches nationales de la matière sont chargées.');
    setValue(empty());
    setShowErrors(false);
    onCreated(dep.id);
  };

  return (
    <Sheet
      visible={visible}
      title="Nouveau département"
      onClose={onClose}
      primary={{ label: 'Créer', onPress: save, loading: create.saving }}
    >
      {subjects.data ? (
        <DepartmentFields
          value={value}
          onChange={setValue}
          errors={showErrors ? errors : {}}
          subjects={subjects.data}
        />
      ) : (
        <LoadingState />
      )}
      {create.error ? <Notice tone="error">{create.error}</Notice> : null}
    </Sheet>
  );
}
