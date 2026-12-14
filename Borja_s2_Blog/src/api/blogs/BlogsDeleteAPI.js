import BASE_URL from "../config";

const BlogsDeleteAPI = async (id) => {
  const res = await fetch(`${BASE_URL}/blogs/${id}/`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
  });

  if (!res.ok) {
    throw await res.json();
  }

  if (res.status === 204) return null;
  return res.json();
};

export default BlogsDeleteAPI;