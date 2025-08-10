import MainLayout from "@/layouts/MainLayout";

export default function SignupPage() {
  return (
    <MainLayout>
      <section className="w-full py-20 flex items-center justify-center">
        <div className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg"
            >
              Create Account
            </button>
          </form>
        </div>
      </section>
    </MainLayout>
  );
}
