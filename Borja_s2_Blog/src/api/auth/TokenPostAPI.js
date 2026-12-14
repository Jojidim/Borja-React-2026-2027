import BASE_URL from "../config";

const TokenPostAPI = async (credentials) => {
  const res = await fetch(`${BASE_URL}/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default TokenPostAPI;