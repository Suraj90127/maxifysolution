import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/reducer/authReducer";
import { useNavigate } from "react-router-dom";

/* ------------------ SMALL COMPONENTS ------------------ */
const RequiredStar = () => <span className="text-red-400 ml-1">*</span>;

/* ------------------ STYLES ------------------ */
const inputStyleClasses =
  "w-full px-4 py-3 border border-white/10 bg-[#36454F]/90 text-lg text-white rounded \
   placeholder-gray-400 focus:ring-2 focus:ring-[#60a5fa] \
   focus:border-[#60a5fa] hover:border-[#60a5fa] \
   outline-none transition-all duration-200";

const labelStyleClasses =
  "block text-base font-semibold text-gray-300 mb-2";

/* ------------------ FORGOT PASSWORD ------------------ */
const ForgotPassword = ({ onBackToLogin }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    setTimeout(() => {
      setLoading(false);
      email
        ? setMessage("Password reset link sent to your email.")
        : setError("Please enter a valid email address.");
    }, 1500);
  };

  return (
    <div className="animate-fadeIn">
      {message && (
        <div className="bg-green-500/20 border border-green-400 text-green-200 px-4 py-3 rounded mb-4">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-500/20 border border-red-400 text-red-200 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleForgotPassword} className="space-y-6">
        <div>
          <label className={labelStyleClasses}>
            Email Address <RequiredStar />
          </label>
          <input
            type="email"
            className={inputStyleClasses}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 font-bold rounded text-white uppercase tracking-wider
          bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]
          hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Sending..." : "Reset Password"}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          onClick={onBackToLogin}
          className="text-[#60a5fa] hover:text-white font-semibold transition"
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

/* ------------------ MAIN LOGIN ------------------ */
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [roleError, setRoleError] = useState(null);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      if (user.role === "admin") navigate("/");
      else setRoleError("Only admin users can log in.");
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setRoleError(null);
    dispatch(loginUser({ login: username, password }));
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage:
          "url('https://i.ibb.co/8LHQLz6d/Chat-GPT-Image-Dec-20-2025-11-41-20-AM.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK BLUE OVERLAY */}
      <div className="absolute inset-0 bg-[#0f172a]/55 backdrop-blur-[2px]" />

      {/* LOGIN CARD */}
      <div className="relative w-full max-w-lg z-10">
        {/* HEADER */}
        <div className="rounded-t-2xl overflow-hidden">
          <div
            className="text-white text-center py-10 shadow-xl animate-fadeIn"
            style={{
              background:
                "linear-gradient(135deg, #1e3a8a 0%, #60a5fa 100%)",
              clipPath:
                "polygon(0 0,100% 0,100% 88%,50% 100%,0 88%)",
            }}
          >
            {isForgotPassword ? (
              <h2 className="text-3xl font-bold">Recover Account</h2>
            ) : (
              <>
                <h2 className="text-3xl font-bold">
                  Welcome to Maxify Solution
                </h2>
                <p className="text-lg opacity-90 mt-1">
                  Admin Login Dashboard
                </p>
              </>
            )}
          </div>
        </div>

        {/* FORM */}
        <div className="bg-[#2F3A40]/95 p-10 rounded-b-2xl shadow-2xl animate-fadeIn">
          {!isForgotPassword ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className={labelStyleClasses}>
                  Email or Phone <RequiredStar />
                </label>
                <input
                  type="text"
                  className={inputStyleClasses}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className={labelStyleClasses}>
                    Password <RequiredStar />
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(true)}
                    className="text-[#60a5fa] hover:text-white font-semibold transition"
                  >
                    Forgot Password?
                  </button>
                </div>

                <input
                  type="password"
                  className={inputStyleClasses}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {(error || roleError) && (
                <p className="text-red-400 text-center">
                  {error || roleError}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 font-bold rounded text-white uppercase tracking-wider
                bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]
                hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>
          ) : (
            <ForgotPassword onBackToLogin={() => setIsForgotPassword(false)} />
          )}
        </div>
      </div>

      {/* ANIMATION */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Login;
