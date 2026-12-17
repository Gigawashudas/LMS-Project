import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const accessToken = sessionStorage.getItem("access");

    axios
      .get("http://127.0.0.1:8000/api/dashboard/", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((response) => {
        setDashboard(response.data);
      })
      .catch(() => {
        setError("Unable to load dashboard. Admin access is required.");
      });
  }, []);

  if (error) {
    return (
      <main>
        <p>{error}</p>
      </main>
    );
  }

  if (!dashboard) {
    return (
      <main>
        <p>Loading dashboard...</p>
      </main>
    );
  }

  const userStats = [
    { role: "Admin", count: dashboard.admin_count },
    { role: "Instructor", count: dashboard.instructor_count },
    { role: "Student", count: dashboard.student_count },
  ];

  const maxCount = Math.max(...userStats.map((item) => item.count), 1);

  return (
    <main>
      <h1>Admin Dashboard</h1>

      <h2>System Overview</h2>

      <div>
        <h3>Total Users</h3>
        <p>{dashboard.total_users}</p>
      </div>

      <div>
        <h3>Total Courses</h3>
        <p>{dashboard.total_courses}</p>
      </div>

      <div>
        <h3>Total Enrollments</h3>
        <p>{dashboard.total_enrollments}</p>
      </div>

      <h2>User Statistics Report</h2>

      <table>
        <thead>
          <tr>
            <th>User Role</th>
            <th>Total Users</th>
          </tr>
        </thead>

        <tbody>
          {userStats.map((item) => (
            <tr key={item.role}>
              <td>{item.role}</td>
              <td>{item.count}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Users by Role - Chart</h2>

      {userStats.map((item) => (
        <div key={item.role}>
          <p>
            {item.role}: {item.count}
          </p>

          <div
            style={{
              width: "100%",
              height: "20px",
              backgroundColor: "#e2e8f0",
            }}
          >
            <div
              style={{
                width: `${(item.count / maxCount) * 100}%`,
                height: "20px",
                backgroundColor: "#6366f1",
              }}
            />
          </div>
        </div>
      ))}
    </main>
  );
}

export default AdminDashboard;
