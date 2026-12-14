import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function NotFound() {
  return (
    <div>
      <Navbar />
      <div className="page">
        <h1>404 - Page Not Found</h1>
        <Link to="/">Go back to Blogs</Link>
      </div>
    </div>
  );
}

export default NotFound;