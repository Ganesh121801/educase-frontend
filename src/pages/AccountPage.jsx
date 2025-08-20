import React from "react";

const AccountSettingsPage = () => {
  const randomImage = `https://randomuser.me/api/portraits/${
    Math.random() > 0.5 ? "men" : "women"
  }/${Math.floor(Math.random() * 90)}.jpg`;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white shadow rounded-xl border p-4">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">
          Account Settings
        </h2>
        
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={randomImage}
              alt="Profile"
              className="w-16 h-16 rounded-full border object-cover"
            />
            <span className="absolute bottom-0 right-0 bg-purple-500 p-1 rounded-full cursor-pointer hover:bg-purple-600 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 7h4l2-3h6l2 3h4v13H3V7z"
                />
              </svg>
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-800 truncate">Marry Doe</h3>
            <p className="text-sm text-gray-500 truncate">Marry@gmail.com</p>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 mt-3 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam.
        </p>
      </div>
    </div>
  );
};

export default AccountSettingsPage;