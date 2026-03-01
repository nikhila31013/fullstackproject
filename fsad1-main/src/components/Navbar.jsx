import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../App.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">PortfolioHub</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* 🔓 NOT LOGGED IN */}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {/* 🎓 STUDENT MENU */}
        {user?.role === "student" && (
          <>
            <Link to="/student">Dashboard</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/marks">Marks</Link>
            <Link to="/feedback">Feedback</Link>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {/* 👩‍🏫 TEACHER MENU */}
        {user?.role === "teacher" && (
          <>
            <Link to="/teacher">Dashboard</Link>
            <Link to="/upload">Assign Marks</Link>
            <Link to="/courses">Courses</Link>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {/* 🛠 ADMIN MENU (keep if you added admin) */}
        {user?.role === "admin" && (
          <>
            <Link to="/admin">Admin Dashboard</Link>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;