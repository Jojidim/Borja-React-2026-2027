import BASE_URL from "../config";

const UsersRetrieveAPI = async (id) => {
  const res = await fetch(`${BASE_URL}/users/${id}/`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default UsersRetrieveAPI;