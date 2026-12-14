import BASE_URL from "../config";

const BlogsPatchAPI = async (id, formData) => {
  const res = await fetch(`${BASE_URL}/blogs/${id}/`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
    body: formData,
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default BlogsPatchAPI;