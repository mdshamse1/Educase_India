import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-[360px] bg-white p-6 flex flex-col justify-end">

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome to PopX
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button 
          onClick={()=> navigate("/register")}
          className="bg-violet-600 text-white py-3 rounded-lg font-semibold">
            Create Account
          </button>

          <button
            onClick={() => navigate("/login")}
            className="bg-violet-200 text-violet-900 py-3 rounded-lg font-semibold"
          >
            Already Registered? Login
          </button>
        </div>

      </div>
    </div>
  );
}

export default Home;
