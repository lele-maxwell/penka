# Data model (draft)

**Status:** draft, to review with the owner. Built around departments (decision 0005).

**Never stored:** student names, individual marks.

```mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : has
    DEPARTMENT ||--o{ MEMBERSHIP : has
    DEPARTMENT ||--o{ INVITATION : sends
    DEPARTMENT ||--o{ CLASS : has
    SUBJECT ||--o{ DEPARTMENT : "is taught in"
    SUBJECT ||--o{ NATIONAL_LESSON : "has (national fiches)"
    CLASS ||--o{ LESSON_PROGRESS : tracks
    NATIONAL_LESSON ||--o{ LESSON_PROGRESS : "is ticked in"
    CLASS ||--o{ SEQUENCE_RESULT : has
    DEPARTMENT ||--o{ REPORT : produces
```

| Table | What it holds |
|---|---|
| `users` / `profiles` | Account (Supabase Auth) and display name |
| `subjects` | Subjects (SVTEEHB, Mathématiques…) |
| `national_lessons` | National fiches de progression: subject, level (6e…Tle), series, chapter, lesson, hours, order. Loaded by Penka, read-only for users |
| `departments` | School name and town, subject, school year, created by |
| `memberships` | Who belongs to which department, with role `hod` or `teacher`, and status (invited / active / removed) |
| `invitations` | Email or link token, department, role, expiry |
| `classes` | Department, level, name (e.g. "4e A"), teacher in charge |
| `lesson_progress` | Class, national lesson, date done, entered by |
| `sequence_results` | Class, séquence number, evaluated G/F, ≥ 10 G/F, optional average, version |
| `sequence_periods` | Department, séquence number, closed or open, closed by, date (closed séquences refuse edits) |
| `change_history` | Old value of a record overwritten in a conflict, who changed it, when |
| `reports` | Department, séquence or period, generated file in Supabase Storage |

Rules:
- Every department table has `department_id`; every query filters on it.
- Every row has a UUID created on the device, a `version`, `updated_at`, a `deleted` flag, and the server change counter used by sync pull.
