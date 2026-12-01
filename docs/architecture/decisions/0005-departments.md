# 0005 – Open Penka to any school and any subject (departments)

**Status:** accepted
**Date:** 2026-12-01

## Context
Penka started for the SVTEEHB department of one school. The owner wants any head of department (HOD), of any subject, in any school, to register and invite their own teachers.

## Decision
- The basic unit of Penka is a **department** = one school + one subject (e.g. "Lycée X – Mathématiques").
- An HOD **registers**, **creates their department**, and **invites their teachers** by email or link.
- **Departments never meet.** An HOD and their teachers see only their own department: its dashboards, classes and data. This holds **even for two departments of the same school**. There is no school-wide view and no school admin role.
- **One person can belong to several departments**, in different schools or in the same school. They pick the department they are working in (a department switcher). Their role can differ per department (HOD in one, teacher in another).
- **Lesson lists are the national fiches de progression**, provided by Penka for each subject and level. SVTEEHB is loaded first; other subjects are added over time. HODs do not type them.
- **Who may register as HOD** (open sign-up or approval): **not decided yet**.

## What it means technically
- Every piece of department data carries a `department_id`.
- The Rust API checks, on every request, that the user is a member of that department and has the right role. Supabase Row Level Security adds a second barrier.
- Sync downloads only the departments the user belongs to.
- The school is stored as a name/place on the department, for display only. It never gives access to anything.

```mermaid
flowchart TD
    U1["Mme A<br/>(HOD)"] -->|HOD| D1["Dept: Lycée X – SVTEEHB"]
    U2["M. B"] -->|teacher| D1
    U2 -->|teacher| D2["Dept: Lycée Y – SVTEEHB"]
    U3["M. C<br/>(HOD)"] -->|HOD| D3["Dept: Lycée X – Maths"]
    U2 -->|teacher| D3
    D1 -. "never share data" .- D3
```

## Consequences
- Data model, roles, sync and reports are built around departments from the start.
- National fiches must be loaded per subject before a department of that subject is useful.
- The CE report template must work for any subject.
- Replaces the earlier rule "SVTEEHB only".
