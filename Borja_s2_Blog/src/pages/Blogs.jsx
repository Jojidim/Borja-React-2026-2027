import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BlogsListAPI from "../api/blogs/BlogsListAPI";
import BlogsPostAPI from "../api/blogs/BlogsPostAPI";
import BlogsPatchAPI from "../api/blogs/BlogsPatchAPI";
import BlogsDeleteAPI from "../api/blogs/BlogsDeleteAPI";

function Blogs() {
  const userId = localStorage.getItem("id");
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  // create state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  // edit state
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editImage, setEditImage] = useState(null);

  const loadBlogs = async (searchQuery = "") => {
    try {
      const query = searchQuery ? `?search=${searchQuery}` : "";
      const data = await BlogsListAPI(query);
      setBlogs(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) {
        formData.append("image", image);
      }

      await BlogsPostAPI(formData);
      setTitle("");
      setContent("");
      setImage(null);
      e.target.reset();
      loadBlogs(search);
    } catch (err) {
      alert(err.detail || "Could not post blog.");
    }
  };

  const handleEditClick = (blog) => {
    setEditId(blog.id);
    setEditTitle(blog.title);
    setEditContent(blog.content);
    setEditImage(null);
  };

  const handleUpdate = async (e, id) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", editTitle);
      formData.append("content", editContent);
      if (editImage) {
        formData.append("image", editImage);
      }

      await BlogsPatchAPI(id, formData);
      setEditId(null);
      loadBlogs(search);
    } catch (err) {
      alert(err.detail || "Could not update blog.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await BlogsDeleteAPI(id);
      setBlogs(blogs.filter((b) => b.id !== id));
    } catch (err) {
      alert(err.detail || "Could not delete blog.");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadBlogs(search);
  };

  return (
    <div>
      <Navbar />
      <div className="page">
        <h1>Blogs</h1>

        <form onSubmit={handleCreate} className="box form">
          <h3>Create a Blog</h3>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Content"
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <button type="submit">Post</button>
        </form>

        <form onSubmit={handleSearch} className="search-row">
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {blogs.map((blog) => (
          <div key={blog.id} className="box">
            {editId === blog.id ? (
              <form onSubmit={(e) => handleUpdate(e, blog.id)} className="form">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                />
                <textarea
                  rows="4"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  required
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditImage(e.target.files[0])}
                />
                <div className="actions">
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setEditId(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div>
                {blog.image && (
                  <img src={blog.image} alt={blog.title} className="post-img" />
                )}
                <h2>
                  <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                </h2>
                <p className="small-text">
                  By{" "}
                  <Link to={`/myprofile/${blog.author?.id}`}>
                    {blog.author?.first_name || blog.author?.username}
                  </Link>{" "}
                  | Created: {new Date(blog.created_at).toLocaleString()} |
                  Updated: {new Date(blog.updated_at).toLocaleString()}
                </p>
                <p>{blog.content}</p>

                <div className="actions">
                  <Link to={`/blogs/${blog.id}`}>View</Link>
                  {String(blog.author?.id) === String(userId) && (
                    <>
                      <button onClick={() => handleEditClick(blog)}>Edit</button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(blog.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blogs;