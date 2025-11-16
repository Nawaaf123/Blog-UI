import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const loadBlogs = async () => {
    try {
      const res = await axios.get("https://localhost:7109/api/blog", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load blogs");
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const deleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const res = await axios.delete(`https://localhost:7109/api/Blog/${id}`, {

        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 200 || res.status === 204) {
        // remove blog from UI
        setBlogs((prev) => prev.filter((b) => b.id !== id));
        alert("Blog deleted successfully!");
      } else {
        throw new Error("Unexpected delete response");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete blog!");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">All Blogs</h2>

      {/* Only ADMIN can create blogs */}
      {role === "Admin" && (
        <Link
          to="/create-blog"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Create Blog
        </Link>
      )}

      <div className="mt-4 flex flex-col gap-4">
        {blogs.map((b) => (
          <div key={b.id} className="p-4 border rounded">
            <h3 className="text-lg font-bold">{b.title}</h3>
            <p className="text-gray-700 mt-2">{b.content}</p>

            {/* Only ADMIN can edit/delete */}
            {role === "Admin" && (
              <div className="mt-3 flex gap-3">
                <Link
                  to={`/edit-blog/${b.id}`}
                  className="text-blue-600 underline"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteBlog(b.id)}
                  className="text-red-600 underline"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blogs;
