import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import UsersRetrieveAPI from "../api/users/UsersRetrieveAPI";
import BlogsListAPI from "../api/blogs/BlogsListAPI";

function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await UsersRetrieveAPI(id);
        setUser(userData);
        const userBlogs = await BlogsListAPI(`?author=${id}`);
        setBlogs(userBlogs);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUser();
  }, [id]);

  if (!user) {
    return (
      <div>
        <Navbar />
        <div className="page">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="page">
        <Link to="/writers">Back to Writers</Link>

        <div className="box">
          {user.avatar && (
            <img src={user.avatar} alt={user.username} className="avatar" />
          )}
          <h1>
            {user.first_name} {user.middle_name} {user.last_name}
          </h1>
          <p className="small-text">@{user.username}</p>
          <p>Email: {user.email}</p>
          <p>Bio: {user.bio || "No bio."}</p>
        </div>

        <h2>Blogs</h2>
        {blogs.map((blog) => (
          <div key={blog.id} className="box">
            <h3>
              <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
            </h3>
            <p className="small-text">
              {new Date(blog.created_at).toLocaleString()}
            </p>
            <p>{blog.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserProfile;