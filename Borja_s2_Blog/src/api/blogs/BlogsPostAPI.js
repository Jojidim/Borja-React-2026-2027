import BASE_URL from "../config";

const BlogsPostAPI = async (formData) => {
  const res = await fetch(`${BASE_URL}/blogs/`, {
    method: "POST",
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
    body: formData,
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default BlogsPostAPI;