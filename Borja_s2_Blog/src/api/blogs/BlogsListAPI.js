import BASE_URL from "../config";

const BlogsListAPI = async (params = "") => {
  const res = await fetch(`${BASE_URL}/blogs/${params}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default BlogsListAPI;