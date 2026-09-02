"use client";
"use client";
"use client";



import { useEffect, useState } from "react";

export default function AdminDetailsPage() {
  const [details, setDetails] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/details");
        const data = await res.json();
        setDetails(data || []);
      } catch (err) {
        setDetails([]);
      }
      setLoading(false);
    }

    load();
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f5f5] p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6">

        <h1 className="text-3xl font-bold mb-6">submitted details</h1>

        {loading ? (
          <p className="text-gray-600">loading...</p>
        ) : details.length === 0 ? (
          <p className="text-gray-600">no details submitted yet.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3 border">name</th>
                <th className="p-3 border">email</th>
                <th className="p-3 border">phone</th>
                <th className="p-3 border">method</th>
                <th className="p-3 border">timestamp</th>
              </tr>
            </thead>

            <tbody>
              {details.map((d, i) => (
                <tr key={i} className="border-b">
                  <td className="p-3 border">{d.name}</td>
                  <td className="p-3 border">{d.email}</td>
                  <td className="p-3 border">{d.phone}</td>
                  <td className="p-3 border">{d.method}</td>
                  <td className="p-3 border">{d.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
