import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const [searchParams] = useSearchParams();

  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const uid = searchParams.get("uid");
  const token = searchParams.get("token");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/accounts/reset-password/",
        {
          uid,
          token,
          new_password: newPassword,
        },
      );

      setMessage(response.data.message);
      setNewPassword("");
    } catch (error) {
      const data = error.response?.data;
      setError(
        data?.error
          ? Array.isArray(data.error)
            ? data.error.join(", ")
            : data.error
          : "Password reset failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <h1>Reset Password</h1>
      <p>Enter your new password.</p>

      {!uid || !token ? (
        <p>Invalid password reset link. Please request a new link.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="new-password">New Password</label>
            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              required
            />
          </div>

          {message && <p>{message}</p>}
          {error && <p>{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      )}

      <p>
        <Link to="/login">Back to Login</Link>
      </p>
    </main>
  );
}

export default ResetPassword;
