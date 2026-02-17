import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LogIn, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("userInfo", JSON.stringify(data));
      setUser(data);
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card border-0 shadow-lg rounded-4 overflow-hidden" 
        style={{ maxWidth: "450px", width: "100%" }}
      >
        <div className="card-body p-5">
          {/* Brand Logo/Icon */}
          <div className="text-center mb-4">
            <div className="bg-primary bg-opacity-10 d-inline-block p-3 rounded-circle mb-3">
              <LayoutDashboard size={40} className="text-primary" />
            </div>
            <h2 className="fw-bold">Welcome Back</h2>
            <p className="text-muted">Please enter your details to sign in</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="mb-3">
              <label className="form-label small fw-semibold text-muted">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0">
                  <Mail size={18} className="text-muted" />
                </span>
                <input
                  type="email"
                  className="form-control form-control-lg bg-light border-0 shadow-none px-3"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="mb-4">
              <label className="form-label small fw-semibold text-muted">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0 shadow-none px-3"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn btn-primary w-100 py-3 fw-bold rounded-3 d-flex align-items-center justify-content-center gap-2 shadow-sm"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm" role="status"></span>
              ) : (
                <>
                  <LogIn size={20} /> Sign In
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary fw-bold text-decoration-none hover-underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Custom Styles */}
      <style>{`
        .form-control:focus {
          background-color: #fff !important;
          border: 1px solid #0d6efd !important;
        }
        .input-group-text {
          border-right: none !important;
        }
        .form-control {
          border-left: none !important;
        }
        .hover-underline:hover {
          text-decoration: underline !important;
        }
        body {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }
      `}</style>
    </div>
  );
};

export default Login;