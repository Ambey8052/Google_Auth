import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";

const Register = ({ onSwitch }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password.trim()) return;

    console.log({
      name,
      email,
      password,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 
    bg-linear-to-br from-black via-zinc-900 to-black text-white">

      <div className="w-full max-w-sm p-6 rounded-2xl 
      bg-white/10 backdrop-blur-lg border border-white/20 
      shadow-[0_0_40px_rgba(168,85,247,0.15)] space-y-5">

        {/* Title */}
        <h1 className="text-xl font-semibold bg-linear-to-r 
        from-purple-300 via-pink-300 to-blue-300 text-transparent bg-clip-text">
          Create Account
        </h1>

        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-pink-400 focus:ring-1 focus:ring-pink-400"
        />

        {/* Register Button */}
        <button
          onClick={handleRegister}
          className="w-full py-2 rounded-md text-sm font-medium 
          bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 
          text-black hover:opacity-90 transition"
        >
          Register
        </button>

        {/* Divider */}
        <div className="flex items-center gap-2 text-xs text-white/40">
          <div className="flex-1 h-px bg-white/20"></div>
          OR
          <div className="flex-1 h-px bg-white/20"></div>
        </div>

        {/* Google Register */}
        <button
          className="w-full flex items-center justify-center gap-2 py-2 rounded-md 
          bg-white/20 hover:bg-white/30 text-sm transition"
        >
          <FaGoogle />
          Continue with Google
        </button>

        {/* Switch to Login */}
        <p className="text-xs text-white/50 text-center">
          Already have an account?{" "}
          <Link to="/login"
            onClick={onSwitch}
            className="text-purple-300 hover:text-purple-200 cursor-pointer"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;