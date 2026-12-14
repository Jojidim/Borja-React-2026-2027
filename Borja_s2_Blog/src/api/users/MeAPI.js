import BASE_URL from "../config";

const MeAPI = async () => {
  const res = await fetch(`${BASE_URL}/users/me/`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default MeAPI;