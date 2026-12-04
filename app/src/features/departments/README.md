# features/departments

A department = one school + one subject (decision 0005). A person can belong to several, with a different role in each.

- `DepartmentProvider`: the person's departments and the **active** one (remembered on the device).
- `useActiveDepartment()`: department, role and membership id inside the signed-in space.
- `ChooseDepartmentScreen` (`/departements`), `DepartmentSwitcher` (top of the sidebar), `NewDepartmentSheet`.
