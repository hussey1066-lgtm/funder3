"use client";

import { useState } from "react";

// ✅ Define User type
type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  verified: boolean;
  ndaSigned: boolean;
};

export default async function DealRoomUserManagement({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Demo-mode users (replace with API later)
  const initialUsers: User[] = [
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

  const [users, setUsers] = useState<User[]>(initialUsers);

  const [newUser, setNewUser] = useState<Pick<User, "name" | "email" | "role">>({
    name: "",
    email: "",
    role: "Viewer",
  });

  function updateRole(userId: string, newRole: string) {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
  }

  function removeUser(userId: string) {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">User Management</h1>
        <p className="text-gray-600 text-lg">
          Manage users and roles for deal room {id}.
        </p>
      </header>

      {/* USER LIST */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Current Users</h2>
        <div className="space-y-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="p-6 bg-gray-50 border rounded-xl shadow-sm space-y-2"
            >
              <p className="text-xl font-semibold">{u.name}</p>
              <p className="text-gray-800">{u.email}</p>
              <p className="text-gray-700">Role: {u.role}</p>
              <p className="text-gray-500 text-sm">
                Verified: {u.verified ? "Yes" : "No"} | NDA Signed:{" "}
                {u.ndaSigned ? "Yes" : "No"}
              </p>
              <div className="flex gap-4 mt-2">
                <button
                  onClick={() => updateRole(u.id, "Buyer")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl"
                >
                  Set Buyer
                </button>
                <button
                  onClick={() => updateRole(u.id, "Seller")}
                  className="px-4 py-2 bg-green-600 text-white rounded-xl"
                >
                  Set Seller
                </button>
                <button
                  onClick={() => removeUser(u.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-xl"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADD NEW USER */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Add New User</h2>
        <div className="space-y-4">
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          />
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          />
          <select
            className="w-full border rounded-xl p-3"
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
          >
            <option>Viewer</option>
            <option>Buyer</option>
            <option>Seller</option>
            <option>Advisor</option>
          </select>
          <button
            onClick={() =>
              setUsers((prev) => [
                ...prev,
                {
                  id: `u${prev.length + 1}`,
                  name: newUser.name,
                  email: newUser.email,
                  role: newUser.role,
                  verified: false,
                  ndaSigned: false,
                },
              ])
            }
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
          >
            Add User
          </button>
        </div>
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
