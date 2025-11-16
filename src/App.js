import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Blogs from "./pages/Blogs.jsx"; // FIXED
import CreateBlog from "./pages/CreateBlog.jsx";
import EditBlog from "./pages/EditBlog.jsx";
import Users from "./pages/Users.jsx";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  return (
    <BrowserRouter>
      {/* NAVBAR */}
      {token && (
        <nav className="bg-gray-800 text-white p-4 flex justify-between">
          <div className="flex gap-4">
            <a href="/blogs" className="hover:underline">Blogs</a>

            {role === "Admin" && (
              <>
                <a href="/create-blog" className="hover:underline">Create Blog</a>
                <a href="/users" className="hover:underline">Manage Users</a>
              </>
            )}
          </div>

          <div className="flex gap-3">
            <span className="text-yellow-300">
              ({role}) {username}
            </span>

            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/";
              }}
              className="text-red-400 hover:text-red-200"
            >
              Logout
            </button>
          </div>
        </nav>
      )}

      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={
            token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
          }
        />

        {/* Login screen */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/login" />}
        />

        {/* Blog List */}
        <Route
          path="/blogs"
          element={token ? <Blogs /> : <Navigate to="/login" />}
        />

        {/* Create blog — Admin only */}
        <Route
          path="/create-blog"
          element={
            token ? (
              role === "Admin" ? (
                <CreateBlog />
              ) : (
                <Navigate to="/blogs" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Edit blog — Admin only */}
        <Route
          path="/edit-blog/:id"
          element={
            token ? (
              role === "Admin" ? (
                <EditBlog />
              ) : (
                <Navigate to="/blogs" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Users management — Admin only */}
        <Route
          path="/users"
          element={
            token ? (
              role === "Admin" ? (
                <Users />
              ) : (
                <Navigate to="/blogs" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
