# Learning Management System (LMS)

A Full Stack Learning Management System built using Django REST Framework and React.

## Technologies Used

**Backend**

- Python
- Django
- Django REST Framework
- Simple JWT Authentication
- SQLite

**Frontend**

- React
- Vite
- React Router
- Axios

## Features

### Authentication and User Management

- User registration and login
- JWT authentication and logout
- Forgot and reset password
- User profile viewing and updating
- Role-based access control
- Admin, Instructor and Student roles

### Course Management

- Course listing and details
- Course creation, updating and deletion by instructors
- Course category management
- Student course enrollment
- Student enrolled courses

### Admin Dashboard

- Total users
- Total courses
- Total enrollments
- Role-wise user statistics
- User statistics table and chart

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
│   ├── public/
│   └── src/
│       ├── components/
│       └── pages/
└── README.md
```

## Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Create and activate a virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
```

3. Install dependencies:

```bash
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers pillow
```

4. Apply migrations:

```bash
python manage.py migrate
```

5. Create an administrator:

```bash
python manage.py createsuperuser
```

6. Start the server:

```bash
python manage.py runserver
```

Backend URL: http://127.0.0.1:8000/

Django Admin: http://127.0.0.1:8000/admin/

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173/

## API Endpoints

### Accounts

| Method     | Endpoint                         | Description         |
| ---------- | -------------------------------- | ------------------- |
| POST       | `/api/accounts/register/`        | Register            |
| POST       | `/api/accounts/login/`           | Login               |
| POST       | `/api/accounts/token/refresh/`   | Refresh JWT         |
| POST       | `/api/accounts/logout/`          | Logout              |
| POST       | `/api/accounts/forgot-password/` | Forgot password     |
| POST       | `/api/accounts/reset-password/`  | Reset password      |
| GET, PATCH | `/api/accounts/profile/`         | View/update profile |

### Courses

| Method             | Endpoint                       | Description               |
| ------------------ | ------------------------------ | ------------------------- |
| GET, POST          | `/api/courses/`                | List/create courses       |
| GET, PATCH, DELETE | `/api/courses/<id>/`           | Course details/management |
| GET, POST          | `/api/courses/categories/`     | List/create categories    |
| POST               | `/api/courses/enroll/`         | Enroll in course          |
| GET                | `/api/courses/my-enrollments/` | View own enrollments      |

### Dashboard

| Method | Endpoint          | Description             |
| ------ | ----------------- | ----------------------- |
| GET    | `/api/dashboard/` | Admin dashboard summary |

## User Roles

- **Admin:** View dashboard and manage categories.
- **Instructor:** Create, view, update and delete own courses.
- **Student:** Browse courses and enroll in courses.

## Development Notes

- SQLite is used as the development database.
- JWT authentication protects restricted API endpoints.
- Axios connects the React frontend with the Django backend.
- Password reset emails are printed in the Django terminal during development.
