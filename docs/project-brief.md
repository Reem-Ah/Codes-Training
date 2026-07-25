# Project Brief

## Project Name

Codes Training Center


## Problem

Training centers manage course information and registrations manually using messages and spreadsheets.

This causes difficulty for visitors, students, and staff.


## Solution

A mobile-friendly MEAN application that allows visitors to browse courses, students to register, and admins to manage courses and enrollments.


## Pages

### Home Page
- Show training center information.
- Display available courses.

### Registration Page
- Student enters information.
- Student selects a course.
- System creates enrollment.

### Admin Page
- Manage courses.
- Review student enrollments.


## Entities

### User

Fields:
- Name
- Email
- Role


### Course

Fields:
- Name
- Price
- Capacity
- Enrolled Students


### Enrollment

Fields:
- Student
- Course
- Status


## MVP

- View courses.
- Register students.
- Track enrollment status.
- Manage course data.


## Out of Scope

- Online payment.
- Chat system.
- Advanced reports.


## Acceptance Criteria

- Visitor can view available courses.
- Student can submit registration.
- System validates empty fields.
- Enrollment status is created.