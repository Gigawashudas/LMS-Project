import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Login from "./pages/Login";
import "./App.css";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import InstructorCourses from "./pages/InstructorCourses";
import AdminDashboard from "./pages/AdminDashboard";
import CategoryManagement from "./pages/CategoryManagement";
import Logout from "./components/Logout";
import MyEnrollments from "./pages/MyEnrollments";

function Home() {
  return (
    <main>
      <h1>Learning Management System</h1>
      <p>Welcome to our LMS platform.</p>
      <Link to="/login">Login to your account</Link>
    </main>
  );
}

function AppContent() {
  useLocation();

  const accessToken = sessionStorage.getItem("access");
  const userRole = sessionStorage.getItem("role");

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>

        {!accessToken && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {accessToken && (
          <>
            <Link to="/profile">Profile</Link>

            {userRole === "INSTRUCTOR" && (
              <Link to="/instructor/courses">Manage Courses</Link>
            )}

            {userRole === "ADMIN" && (
              <>
                <Link to="/admin/dashboard">Admin Dashboard</Link>
                <Link to="/admin/categories">Categories</Link>
              </>
            )}

            {userRole === "STUDENT" && (
              <Link to="/my-enrollments">My Enrollments</Link>
            )}

            <Logout />
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />

        <Route
          path="/instructor/courses"
          element={
            <ProtectedRoute allowedRoles={["INSTRUCTOR"]}>
              <InstructorCourses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <CategoryManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-enrollments"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <MyEnrollments />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
