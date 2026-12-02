// School, town, subject and year of a department. Used at sign-up and for "new department".
import { AppText, Notice, Select, TextField } from '@/components/ui';
import type { NewDepartment, Subject } from '@/api';

type Props = {
  value: NewDepartment;
  onChange: (v: NewDepartment) => void;
  errors: Partial<Record<keyof NewDepartment, string>>;
  subjects: Subject[];
};

export function DepartmentFields({ value, onChange, errors, subjects }: Props) {
  const set = (k: keyof NewDepartment) => (v: string) => onChange({ ...value, [k]: v });
  const subject = subjects.find((s) => s.id === value.subjectId);
  return (
    <>
      <TextField
        label="Établissement"
        value={value.schoolName}
        onChangeText={set('schoolName')}
        placeholder="Lycée bilingue de…"
        error={errors.schoolName}
      />
      <TextField label="Ville" value={value.town} onChangeText={set('town')} error={errors.town} />
      <Select
        label="Matière"
        value={value.subjectId}
        onChange={set('subjectId')}
        options={subjects.map((s) => ({ key: s.id, label: s.name }))}
      />
      {errors.subjectId ? <AppText variant="small">{errors.subjectId}</AppText> : null}
      {subject && !subject.fichesAvailable ? (
        <Notice tone="warning">
          Les fiches nationales de {subject.name} ne sont pas encore chargées dans Penka. Vous pourrez créer
          le département, et la progression sera disponible dès leur ajout.
        </Notice>
      ) : null}
      <TextField
        label="Année scolaire"
        value={value.schoolYear}
        onChangeText={set('schoolYear')}
        placeholder="2026-2027"
        error={errors.schoolYear}
      />
    </>
  );
}
