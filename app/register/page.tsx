


import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f5f5f5] px-6">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center">create account</h1>

        <p className="text-gray-600 text-center mb-8">
          welcome. let's get you started.
        </p>

        <form className="space-y-6">

          <div>
            <label className="block text-sm font-medium mb-2">email</label>
            <input
              type="email"
              className="w-full border rounded-lg px-4 py-2"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">password</label>
            <input
              type="password"
              className="w-full border rounded-lg px-4 py-2"
              placeholder="choose a password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            register
          </button>
        </form>

        <div className="text-center mt-8">
          <p className="text-gray-600">already have an account?</p>
          <Link
            href="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            login
          </Link>
        </div>

      </div>
    </main>
  );
}
