import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import BlogsRetrieveAPI from "../api/blogs/BlogsRetrieveAPI";
import BlogsPatchAPI from "../api/blogs/BlogsPatchAPI";
import BlogsDeleteAPI from "../api/blogs/BlogsDeleteAPI";

function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = localStorage.getItem("id");

  const [blog, setBlog] = useState(null);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await BlogsRetrieveAPI(id);
        setBlog(data);
        setTitle(data.title);
        setContent(data.content);
      } catch (err) {
        console.log(err);
      }
    };
    fetchBlog();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) {
        formData.append("image", image);
      }

      const updated = await BlogsPatchAPI(id, formData);
      setBlog(updated);
      setEditing(false);
    } catch (err) {
      alert(err.detail || "Failed to update.");
    }
  };

  const handleDelete = async () => {
    try {
      await BlogsDeleteAPI(id);
      navigate("/");
    } catch (err) {
      alert(err.detail || "Failed to delete.");
    }
  };

  if (!blog) {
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
        <Link to="/">Back to Blogs</Link>

        <div className="box">
          {editing ? (
            <form onSubmit={handleUpdate} className="form">
              <h2>Edit Blog</h2>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <textarea
                rows="6"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
              <div className="actions">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setEditing(false)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div>
              {blog.image && (
                <img src={blog.image} alt={blog.title} className="post-img" />
              )}
              <h1>{blog.title}</h1>
              <p className="small-text">
                Author:{" "}
                <Link to={`/myprofile/${blog.author?.id}`}>
                  {blog.author?.first_name} {blog.author?.last_name} (
                  {blog.author?.username})
                </Link>
              </p>
              <p className="small-text">
                Created: {new Date(blog.created_at).toLocaleString()} | Updated:{" "}
                {new Date(blog.updated_at).toLocaleString()}
              </p>
              <p className="content-text">{blog.content}</p>

              {String(blog.author?.id) === String(userId) && (
                <div className="actions">
                  <button onClick={() => setEditing(true)}>Edit</button>
                  <button className="delete-btn" onClick={handleDelete}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BlogDetail;