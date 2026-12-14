import BASE_URL from "../config";

const BlogsRetrieveAPI = async (id) => {
  const res = await fetch(`${BASE_URL}/blogs/${id}/`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default BlogsRetrieveAPI;