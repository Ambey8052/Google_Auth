import { useNavigate } from "react-router-dom";
// import Login from "./Login";
import { Link } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 
    bg-gradient-to-br from-black via-zinc-900 to-black text-white">

      <div className="w-full max-w-md p-8 rounded-2xl 
      bg-white/10 backdrop-blur-lg border border-white/20 
      text-center space-y-6 shadow-[0_0_40px_rgba(99,102,241,0.15)]">

        {/* 404 */}
        <h1 className="text-6xl font-bold 
        bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 
        text-transparent bg-clip-text">
          404
        </h1>

        {/* Message */}
        <div className="space-y-2">
          <h2 className="text-lg text-white/80">
            Page not found
          </h2>
          <p className="text-sm text-white/50">
            The page you’re looking for doesn’t exist or has been moved.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">

          {/* <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-md text-sm 
            bg-gradient-to-r from-blue-400 to-purple-400 
            text-black hover:opacity-90 transition"
          >
            Go Home
          </button> */}

          <Link to ="/login"
            // onClick={() => navigate(Login)}
            className="px-4 py-2 rounded-md text-sm 
            bg-white/20 hover:bg-white/30 transition"
          >
            LogIn
          </Link>

        </div>

      </div>
    </div>
  );
};

export default NotFound;
