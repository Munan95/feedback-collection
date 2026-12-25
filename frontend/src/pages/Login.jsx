import { useState } from "react";
import { Bounce, toast } from "react-toastify";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();
  
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await api.post("auth/login", { email, password });

      toast.success('Login success!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });

      navigate("/dashboard");
    } catch (error) {
      toast.error('Login fail!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-6 min-h-screen justify-center items-center p-4 bg-emerald-50/30">
        <p className="text-3xl font-semibold text-gray-800">Admin login</p>

        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-4 w-full max-w-sm bg-white rounded-2xl p-8 shadow-md"
        >
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="password"
            placeholder="Admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white font-semibold p-3 rounded-xl hover:bg-emerald-700 cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
};

export default Login;