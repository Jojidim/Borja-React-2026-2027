import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import MeAPI from "../api/users/MeAPI";
import UsersPatchAPI from "../api/users/UsersPatchAPI";
import BlogsListAPI from "../api/blogs/BlogsListAPI";

function MyProfile() {
  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [editing, setEditing] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const me = await MeAPI();
        setUser(me);
        setFirstName(me.first_name || "");
        setMiddleName(me.middle_name || "");
        setLastName(me.last_name || "");
        setEmail(me.email || "");
        setBio(me.bio || "");

        const myBlogs = await BlogsListAPI(`?author=${me.id}`);
        setBlogs(myBlogs);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMe();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("first_name", firstName);
      formData.append("middle_name", middleName);
      formData.append("last_name", lastName);
      formData.append("email", email);
      formData.append("bio", bio);
      if (avatar) {
        formData.append("avatar", avatar);
      }

      const updated = await UsersPatchAPI(user.id, formData);
      setUser(updated);
      setEditing(false);
    } catch (err) {
      alert(err.detail || "Failed to update profile.");
    }
  };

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
        <h1>My Profile</h1>

        <div className="box">
          {editing ? (
            <form onSubmit={handleSave} className="form">
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Middle Name"
                value={middleName}
                onChange={(e) => setMiddleName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                rows="3"
                placeholder="Bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setAvatar(e.target.files[0])}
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
              {user.avatar && (
                <img src={user.avatar} alt={user.username} className="avatar" />
              )}
              <h2>
                {user.first_name} {user.middle_name} {user.last_name}
              </h2>
              <p className="small-text">@{user.username}</p>
              <p>Email: {user.email}</p>
              <p>Bio: {user.bio || "No bio."}</p>
              <button onClick={() => setEditing(true)}>Edit Profile</button>
            </div>
          )}
        </div>

        <h2>My Blogs</h2>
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

export default MyProfile;