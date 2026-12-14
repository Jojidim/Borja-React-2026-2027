import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import UsersListAPI from "../api/users/UsersListAPI";

function Writers() {
  const [writers, setWriters] = useState([]);
  const [search, setSearch] = useState("");

  const loadWriters = async (searchQuery = "") => {
    try {
      const query = searchQuery ? `?search=${searchQuery}` : "";
      const data = await UsersListAPI(query);
      setWriters(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadWriters();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadWriters(search);
  };

  return (
    <div>
      <Navbar />
      <div className="page">
        <h1>Writers</h1>

        <form onSubmit={handleSearch} className="search-row">
          <input
            type="text"
            placeholder="Search writers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="writers-grid">
          {writers.map((user) => (
            <div key={user.id} className="box">
              {user.avatar && (
                <img src={user.avatar} alt={user.username} className="avatar" />
              )}
              <h3>
                {user.first_name} {user.middle_name} {user.last_name}
              </h3>
              <p className="small-text">@{user.username}</p>
              <p className="small-text">{user.email}</p>
              <p>{user.bio}</p>
              <Link to={`/myprofile/${user.id}`}>View Profile</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Writers;