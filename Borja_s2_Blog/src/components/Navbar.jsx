import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("id");
    navigate("/auth");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        MyBlog
      </Link>
      <div className="nav-links">
        <Link to="/">Blogs</Link>
        <Link to="/writers">Writers</Link>
        <Link to="/myprofile">My Profile</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;