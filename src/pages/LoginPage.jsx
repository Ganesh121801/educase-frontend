import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Normally, validate credentials with backend
    // But now just redirect to Settings
    navigate("/account");
  };

  return (
    <div className="flex flex-col justify-start h-[600px]">
      <div>
        <h1 className="text-xl font-bold mb-4">Welcome Back!</h1>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-purple-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-purple-500"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white font-medium py-2 rounded mt-4 cursor-pointer hover:bg-purple-700"
          >
            Login
          </button>
        </form>

        {/* Signup Option */}
        <p className="text-sm text-center text-gray-500 mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-purple-600 font-medium cursor-pointer ">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
