erDiagram
  courses ||--o{ modules : contains
  courses ||--o{ weekly_schedules : plans
  modules ||--o{ weekly_schedules : plans
  courses ||--o{ schedules : has
  modules ||--o{ schedules : has
  weekly_schedules |o--o{ schedules : generates
  users ||--o{ weekly_schedules : creates
  users ||--o{ schedules : creates
  schedules ||--|{ schedule_staff : assigns
  users ||--o{ schedule_staff : teaches
  schedule_staff ||--o| teaching_logs : records
  users |o--o{ teaching_logs : reviews
  users ||--o{ notifications : receives
  users |o--o{ audit_logs : performs

  ## Changes from the original ER diagram
- schedules.staff_id is replaced by the schedule_staff table
- weekly_schedules is added for weekly plans
- teaching_logs is unique on schedule_id and staff_id together
- schedules has approval_status, reviewed_by, reviewed_at, rejection_reason
- teaching_logs has attendance_count
- notifications and audit_logs are added for new features
- version columns are added to prevent lost updates