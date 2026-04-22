# API Documentation

Base URL: `/api`

Auth
- `POST /auth/register` — body: `{ name, email, password }` — returns `{ token, user }`
- `POST /auth/login` — body: `{ email, password }` — returns `{ token, user }`

Users
- `GET /users/me` — returns profile (requires Bearer token)
- `PUT /users/me` — update profile (requires Bearer token)

Leaves
- `POST /leaves` — apply leave (Bearer). form fields: `type`, `startDate`, `endDate`, `reason`, optional file `attachment` (multipart)
- `GET /leaves/me` — user leave history (Bearer)
- `GET /leaves/dashboard` — user stats (Bearer)

Admin
- `GET /admin/dashboard` — admin stats (Bearer admin)
- `GET /admin/leaves` — list leaves with optional query `status`, `type`, `startDate`, `endDate` (Bearer admin)
- `PUT /admin/leaves/:id` — update leave status (body: `{ status, adminRemarks }`) (Bearer admin)
- `GET /admin/employees` — list employees (Bearer admin)
- `POST /admin/employees` — create employee (Bearer admin)
- `PUT /admin/employees/:id` — update employee (Bearer admin)
- `DELETE /admin/employees/:id` — delete employee (Bearer admin)
