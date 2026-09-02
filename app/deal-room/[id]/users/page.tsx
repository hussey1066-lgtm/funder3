"use client";
"use client";



import { useState } from "react";

export default function DealRoomUserManagement({ params }) {
  const { id } = params;

  // Demo-mode users (replace with API later)
  const initialUsers = [
    {
      id: "u1",
      name: "John Carter",
      email: "john.carter@example.com",
      role: "Buyer",
      verified: true,
      ndaSigned: true,
    },
    {
      id: "u2",
      name: "Maria López",
      email: "maria.lopez@example.com",
      role: "Seller",
      verified: true,
      ndaSigned: true,
    },
    {
      id: "u3",
      name: "Carlos Ruiz",
      email: "carlos.ruiz@example.com",
      role: "Advisor",
      verified: false,
      ndaSigned: false,
    },
  ];

  const [users, setUsers] = useState(initialUsers);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "Viewer",
  });

  function updateRole(userId, newRole) {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
  }

  function removeUser(userId) {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  }

  function addUser(e) {
    e.preventDefault();

    const id = "u" + (users.length + 1);

    setUsers((prev) => [
      ...prev,
      {
        id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        verified: false,
        ndaSigned: false,
      },
    ]);

    setNewUser({ name: "", email: "", role: "Viewer" });
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">User Management</h1>
        <p className="text-gray-600 text-lg">
          Manage participants, roles, and access for this deal room.
        </p>
      </header>

      {/* USER LIST */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Participants</h2>

        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="p-6 border rounded-xl bg-white shadow-sm space-y-4"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xl font-semibold">{user.name}</p>
                  <p className="text-gray-600">{user.email}</p>
                </div>

                <button
                  onClick={() => removeUser(user.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg"
                >
                  Remove
                </button>
              </div>

              {/* Role Selector */}
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Role:</span>
                <select
                  value={user.role}
                  onChange={(e) => updateRole(user.id, e.target.value)}
                  className="border rounded-xl p-2"
                >
                  <option>Buyer</option>
                  <option>Seller</option>
                  <option>Advisor</option>
                  <option>Viewer</option>
                </select>
              </div>

              {/* Compliance Badges */}
              <div className="flex gap-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    user.verified
                      ? "bg-green-600 text-white"
                      : "bg-gray-300 text-gray-700"
                  }`}
                >
                  {user.verified ? "Verified" : "Not Verified"}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    user.ndaSigned
                      ? "bg-blue-600 text-white"
                      : "bg-gray-300 text-gray-700"
                  }`}
                >
                  {user.ndaSigned ? "NDA Signed" : "NDA Pending"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADD USER */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-10">
        <h2 className="text-2xl font-bold">Add User</h2>

        <form onSubmit={addUser} className="space-y-6">
          <div className="space-y-3">
            <label className="text-lg font-medium">Name</label>
            <input
              type="text"
              required
              value={newUser.name}
              onChange={(e) =>
                setNewUser((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full border rounded-xl p-3 text-lg"
            />
          </div>

          <div className="space-y-3">
            <label className="text-lg font-medium">Email</label>
            <input
              type="email"
              required
              value={newUser.email}
              onChange={(e) =>
                setNewUser((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full border rounded-xl p-3 text-lg"
            />
          </div>

          <div className="space-y-3">
            <label className="text-lg font-medium">Role</label>
            <select
              value={newUser.role}
              onChange={(e) =>
                setNewUser((prev) => ({ ...prev, role: e.target.value }))
              }
              className="w-full border rounded-xl p-3 text-lg"
            >
              <option>Viewer</option>
              <option>Buyer</option>
              <option>Seller</option>
              <option>Advisor</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow hover:bg-blue-700 transition"
          >
            Add User
          </button>
        </form>
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
