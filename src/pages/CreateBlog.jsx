import { useState } from "react";
import axios from "axios";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const authorId = localStorage.getItem("userId");

  const handleCreateBlog = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://localhost:7109/api/blog",
        {
          title,
          content,
          authorId: Number(authorId),
          isPublished: true,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Blog created successfully!");
      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create blog");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create Blog</h2>

      {message && <p className="mb-3">{message}</p>}

      <form onSubmit={handleCreateBlog}>
        <input
          type="text"
          placeholder="Title"
          className="w-full border p-2 mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          className="w-full border p-2 mb-3 h-32"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Create Blog
        </button>
      </form>
    </div>
  );
}

export default CreateBlog;
