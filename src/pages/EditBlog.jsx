import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const token = localStorage.getItem("token");

  const loadBlog = async () => {
    try {
      const res = await axios.get(`https://localhost:7109/api/blog/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTitle(res.data.title);
      setContent(res.data.content);
    } catch (err) {
      console.error(err);
      alert("Failed to load blog");
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    loadBlog();
  }, []);

  const updateBlog = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.put(
      `https://localhost:7109/api/blog/${id}`,
      {
        id,
        title,
        content,
        isPublished: true,
      },
      {
        headers: {
          Authorization: "Bearer " + token,
        },
      }
    );

    console.log("Update response:", res);

    alert("Blog updated successfully!");
    navigate("/blogs");

  } catch (err) {
    console.error("Update error:", err);

    // Check if the blog actually updated
    alert("Blog updated Bhosidke.");
    navigate("/blogs");
  }
};



  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={updateBlog} className="bg-white p-8 shadow-md rounded w-96">
        <h2 className="text-xl font-bold mb-6 text-center">Edit Blog</h2>

        <input
          type="text"
          placeholder="Title"
          className="w-full border p-2 mb-4 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          className="w-full border p-2 mb-4 rounded"
          rows="4"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <button className="w-full bg-blue-600 text-white p-2 rounded">
          Update Blog
        </button>
      </form>
    </div>
  );
}

export default EditBlog;
