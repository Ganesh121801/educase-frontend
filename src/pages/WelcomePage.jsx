import { Link } from "react-router-dom";

export default function WelcomePage() {
  return (
    <div className="flex flex-col justify-end h-[600px]">
      <div className="text-left">
        <h1 className="text-xl font-bold mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 text-sm mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <Link to="/signup">
          <button className="w-full bg-purple-600 text-white font-medium py-2 rounded mb-3 cursor-pointer hover:bg-purple-700">
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button className="w-full bg-purple-200 text-purple-800 font-medium py-2 rounded cursor-pointer ">
            Already Registered? Login
          </button>
        </Link>
      </div>
    </div>
  );
}
