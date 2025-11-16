import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "Viewer"
  });

  const token = localStorage.getItem("token");

  const loadUsers = async () => {
    const res = await axios.get("https://localhost:7109/api/users", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const createUser = async () => {
    await axios.post(
      "https://localhost:7109/api/users",
      { ...form },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setForm({ username: "", password: "", role: "Viewer" });
    loadUsers();
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    await axios.delete(`https://localhost:7109/api/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    loadUsers();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">User Management</h2>

      <div className="mt-4">
        <input
          className="border p-2 mr-2"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          className="border p-2 mr-2"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <select
          className="border p-2 mr-2"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option>Admin</option>
          <option>Viewer</option>
        </select>

        <button
          onClick={createUser}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Create User
        </button>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-bold">Existing Users:</h3>

        {users.map((u) => (
          <div key={u.id} className="border p-3 mt-2 rounded flex justify-between">
            <div>
              <b>{u.username}</b> — {u.role}
            </div>

            {u.username !== "admin" && (
              <button
                onClick={() => deleteUser(u.id)}
                className="text-red-600"
              >
                ❌ Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
