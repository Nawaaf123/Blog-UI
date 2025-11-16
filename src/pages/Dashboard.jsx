function Dashboard() {
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Welcome, {username} 👋</h1>
      <p className="mt-2">Role: <b>{role}</b></p>

      <div className="mt-6 space-x-4">
        <a
          href="/blogs"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Blogs
        </a>

        {role === "Admin" && (
          <a
            href="/users"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Manage Users
          </a>
        )}

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
