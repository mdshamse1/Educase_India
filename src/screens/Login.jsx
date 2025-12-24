import { useNavigate } from "react-router-dom";
import { userData } from "../data/userData";

function Login() {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/profile");
    };

    return (
        <div className="min-h-screen flex justify-center bg-gray-100">
            <div className="w-[360px] bg-white p-6">

                <h2 className="text-3xl font-bold mb-6">
                    Signin to your <br /> PopX account
                </h2>

                <div className="space-y-6">

                    <input
                        type="email"
                        defaultValue={userData.email}
                        className="w-full border px-4 py-3 rounded-lg"
                    />

                    <input
                        type="password"
                        defaultValue={userData.password}
                        className="w-full border px-4 py-3 rounded-lg"
                    />

                    <button
                        onClick={handleLogin}
                        className="w-full bg-violet-600 text-white py-3 rounded-lg font-semibold"
                    >
                        Login
                    </button>

                </div>
            </div>
        </div>
    );
}

export default Login;
