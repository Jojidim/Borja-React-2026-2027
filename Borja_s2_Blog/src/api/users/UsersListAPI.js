import BASE_URL from "../config";

const UsersListAPI = async (params = "") => {
  const res = await fetch(`${BASE_URL}/users/${params}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default UsersListAPI;