"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function BuyerStep3Page() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    // Example: redirect if form is incomplete
    if (!form.name) {
      console.log("Waiting for user input...");
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    router.push("/applications/buyer/step-4");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block font-medium mb-1">Name</label>
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        className="border rounded px-3 py-2 w-full"
      />

      <label className="block font-medium mb-1">Email</label>
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        className="border rounded px-3 py-2 w-full"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Continue
      </button>
    </form>
  );
}
