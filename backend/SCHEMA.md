# MongoDB Schemas

Users collection (`users`)
- `_id` ObjectId
- `name` string
- `email` string (unique)
- `password` string (hashed)
- `role` enum `employee|admin`
- `department` ObjectId -> `departments`
- `joiningDate` date
- `leaveBalance` number

Leaves collection (`leaves`)
- `_id` ObjectId
- `user` ObjectId -> `users`
- `type` enum `Casual|Sick|Paid|Emergency`
- `startDate` date
- `endDate` date
- `days` number
- `reason` string
- `attachment` string (file path)
- `status` enum `Pending|Approved|Rejected`
- `adminRemarks` string

Departments collection (`departments`)
- `_id` ObjectId
- `name` string
