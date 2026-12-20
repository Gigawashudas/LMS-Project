# Learning Management System (LMS)

A full-stack Learning Management System developed using Django REST Framework and React. The platform provides role-based functionality for Admin, Instructor, and Student users.

## Project Overview

The LMS platform allows instructors to create and manage courses, students to browse and enroll in courses, and administrators to manage the platform through a dashboard.

## Features

### Authentication & User Management

- User registration and login
- JWT authentication
- Access and refresh token management
- Token refresh and logout
- Forgot password and password reset
- Secure password hashing
- Role-based access control
- User profile viewing and updating
- Profile avatar upload

### LMS Core Features

- Course listing and course details
- Course creation and management
- Instructor-specific course management
- Course category management
- Student course enrollment
- My Enrollments page
- Role-specific profile statistics

### Dashboard

- Admin dashboard
- Total users
- Total courses
- Total enrollments
- User role statistics

### Frontend

- React-based interface
- Protected routes
- Role-based navigation
- Shared Axios API instance
- JWT authentication handling
- Responsive layout

## Technology Stack

### Backend

- Python
- Django
- Django REST Framework
- Simple JWT
- SQLite

### Frontend

- React
- Vite
- JavaScript
- Axios
- React Router DOM
- CSS

## Project Structure

```text
LMS-Project/
├── backend/
│   ├── accounts/
│   ├── courses/
│   ├── dashboard/
│   ├── config/
│   └── manage.py
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/Gigawashudas/LMS-Project.git
cd LMS-Project
```

### 2. Backend Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers Pillow
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

Django Admin: `http://127.0.0.1:8000/admin/`

### 3. Frontend Setup

Open another terminal:

```bash
cd LMS-Project/frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173/`

## User Roles

| Role       | Responsibilities                     |
| ---------- | ------------------------------------ |
| Admin      | Dashboard and category management    |
| Instructor | Create and manage own courses        |
| Student    | Browse courses and enroll in courses |

## Main API Endpoints

| Endpoint                         | Description            |
| -------------------------------- | ---------------------- |
| `/api/accounts/register/`        | User registration      |
| `/api/accounts/login/`           | User login             |
| `/api/accounts/token/refresh/`   | Refresh JWT token      |
| `/api/accounts/logout/`          | User logout            |
| `/api/accounts/forgot-password/` | Request password reset |
| `/api/accounts/reset-password/`  | Reset password         |
| `/api/accounts/profile/`         | User profile           |
| `/api/courses/`                  | Course management      |
| `/api/courses/categories/`       | Course categories      |
| `/api/courses/enroll/`           | Course enrollment      |
| `/api/courses/my-enrollments/`   | Student enrollments    |
| `/api/dashboard/`                | Admin dashboard        |

## GitHub Repository

https://github.com/Gigawashudas/LMS-Project
