function Profile() {
  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-[360px] bg-white">

        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Account Settings
          </h2>
        </div>

        <div className="px-6 py-5 flex items-center gap-4">
          <div className="relative">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="profile"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="absolute bottom-0 right-0 bg-violet-600 p-1.5 rounded-full">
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
                <circle cx="12" cy="13" r="3" />
              </svg>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              Marry Doe
            </h3>
            <p className="text-sm text-gray-500">
              Marry@Gmail.Com
            </p>
          </div>
        </div>

        <div className="px-6 text-sm text-gray-700 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam
        </div>

        <div className="my-6 border-t border-dashed border-gray-300" />

      </div>
    </div>
  );
}

export default Profile;
