# Software requirements: Course Management System

## Users
- Admin: manages staff, courses, modules, schedules, reviews and reports
- Staff: sees assigned sessions and submits teaching logs

## Functional requirements
- FR1: Admin and staff log in with email and password and receive a JWT
- FR2: Admin adds, edits, deactivates and reactivates staff
- FR3: Admin manages courses and their modules
- FR4: Admin creates daily and weekly schedules for one or more staff
- FR5: The system rejects overlapping schedules
- FR6: A different admin approves or rejects each schedule
- FR7: Staff see only their own approved sessions
- FR8: Staff submit one teaching log for each assigned session
- FR9: Admin approves or rejects logs, with a reason for rejection
- FR10: A session is completed when all its assigned logs are approved
- FR11: Dashboards and PDF and Excel reports show progress

## Quality requirements
- NFR1: Passwords are stored only as hashes
- NFR2: Every API except login and health check needs a valid JWT
- NFR3: An old copy of a record cannot overwrite newer data
- NFR4: Lists refresh automatically within 30 seconds

## Existing problems to solve
- P1: Updates overwrite or lose data (NFR3)
- P2: Auto fetch does not work (NFR4)
- P3: Schedules are approved without middleware (FR6)
- P4: Schedules conflict (FR5)