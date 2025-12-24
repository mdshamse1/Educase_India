import { useNavigate } from "react-router-dom";
function Signup() {
    const navigate = useNavigate();
  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-[360px] bg-white p-6 flex flex-col">

        <div className="mt-6 mb-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Create your <br /> PopX account
          </h2>
        </div>

        <div className="flex-1 space-y-5">

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-violet-600">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              defaultValue="Marry Doe"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-violet-600">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              defaultValue="Marry Doe"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-violet-600">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              defaultValue="Marry Doe"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-violet-600">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              defaultValue="Marry Doe"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-violet-600">
              Company name
            </label>
            <input
              type="text"
              defaultValue="Marry Doe"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="mt-4">
            <p className="text-sm font-medium text-gray-900 mb-2">
              Are you an Agency?<span className="text-red-500">*</span>
            </p>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  defaultChecked
                  className="accent-violet-600 w-5 h-5"
                />
                Yes
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  className="accent-violet-600 w-5 h-5"
                />
                No
              </label>
            </div>
          </div>

        </div>

        <button
        onClick={()=>navigate("/profile")}
        className="mt-6 bg-violet-600 text-white py-3 rounded-lg font-semibold">
          Create Account
        </button>

      </div>
    </div>
  );
}

export default Signup;
