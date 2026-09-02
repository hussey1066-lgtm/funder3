"use client";
"use client";



import { useState } from "react";

export default function BuyerSecurity() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [twoFA, setTwoFA] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);

  function updatePassword() {
    if (!currentPassword || !newPassword) {
      alert("Please fill in both fields");
      return;
    }

    alert("Password updated (demo mode)");
    setCurrentPassword("");
    setNewPassword("");
  }

  function saveSecurity() {
    alert("Security settings saved");
  }

  function logoutAll() {
    alert("All sessions logged out (demo mode)");
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Security Settings</h1>
        <p className="text-gray-600 text-lg mt-2">
          Manage your password, authentication, and account protection.
        </p>
      </section>

      {/* Password Section */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Change Password</h2>

        <div className="space-y-4">
          <div>
            <label className="font-semibold">Current Password</label>
            <input
              type="password"
              className="block w-full border rounded-lg p-3 mt-1"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">New Password</label>
            <input
              type="password"
              className="block w-full border rounded-lg p-3 mt-1"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={updatePassword}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Update Password
        </button>
      </section>

      {/* Authentication Section */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Authentication</h2>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={twoFA}
            onChange={() => setTwoFA(!twoFA)}
          />
          Enable Two-Factor Authentication (2FA)
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={loginAlerts}
            onChange={() => setLoginAlerts(!loginAlerts)}
          />
          Send login alerts for new devices
        </label>
      </section>

      {/* Session Management */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Session Management</h2>

        <p className="text-gray-700">
          Log out from all devices except this one.
        </p>

        <button
          onClick={logoutAll}
          className="px-6 py-3 bg-red-600 text-white rounded-xl"
        >
          Log Out All Sessions
        </button>
      </section>

      <button
        onClick={saveSecurity}
        className="px-6 py-3 bg-blue-600 text-white rounded-xl"
      >
        Save Security Settings
      </button>

      <a
        href="/buyer/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Dashboard
      </a>
    </main>
  );
}
