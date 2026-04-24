import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {useGoogleLogin} from '@react-oauth/google';
import { googleAuth } from "../api";


const Login = ({ onSwitch }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!name.trim() || !email.trim() || !password.trim()) return;
    console.log({ name, email, password });
  };

  const responseGoogle = async (authResult) => {
    try {
      if (!authResult?.code) {
        return;
      }

      const response = await googleAuth(authResult.code);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/");
    } catch (err) {
      console.log("error while requesting google code:", err);
    }
  };

  const errorGoogle = (error) => {
    console.log("Google Login Error:", error);
  };

  const googleLogin = useGoogleLogin({
    onSuccess: responseGoogle,
    onError: errorGoogle,
    flow: 'auth-code'
  }) 

  return (
    <div className="min-h-screen flex items-center justify-center px-4 
    bg-gradient-to-br from-black via-zinc-900 to-black text-white">

      <div className="w-full max-w-sm p-6 rounded-2xl 
      bg-white/10 backdrop-blur-lg border border-white/20 
      shadow-[0_0_40px_rgba(59,130,246,0.15)] space-y-5">

        {/* Title */}
        <h1 className="text-xl font-semibold bg-gradient-to-r 
        from-blue-300 to-purple-300 text-transparent bg-clip-text">
          Welcome Back
        </h1>

        {/* Name */}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-pink-400 focus:ring-1 focus:ring-pink-400"
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full py-2 rounded-md text-sm font-medium 
          bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 
          text-black hover:opacity-90 transition"
        >
          Login
        </button>

        {/* Divider */}
        <div className="flex items-center gap-2 text-xs text-white/40">
          <div className="flex-1 h-px bg-white/20"></div>
          OR
          <div className="flex-1 h-px bg-white/20"></div>
        </div>

        {/* Google Login */}
        <button
          onClick={googleLogin}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-md 
          bg-white/20 hover:bg-white/30 text-sm transition"
        >
          <FaGoogle />
          Continue with Google
        </button>

        {/* Register */}
        <p className="text-xs text-white/50 text-center">
          Don’t have an account?{" "}
          <Link to="/register"
            onClick={onSwitch}
            className="text-blue-300 hover:text-blue-200 cursor-pointer"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;