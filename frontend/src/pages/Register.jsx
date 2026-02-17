import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, UserPlus, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";

const Register = ({ setUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password }
      );

      localStorage.setItem("userInfo", JSON.stringify(data));
      setUser(data);
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="card border-0 shadow-lg rounded-4 overflow-hidden" 
        style={{ maxWidth: "480px", width: "100%" }}
      >
        <div className="card-body p-5">
          {/* Brand Logo/Icon */}
          <div className="text-center mb-4">
            <div className="bg-primary bg-opacity-10 d-inline-block p-3 rounded-circle mb-3">
              <LayoutDashboard size={40} className="text-primary" />
            </div>
            <h2 className="fw-bold">Create Account</h2>
            <p className="text-muted">Join TaskFlow and stay organized</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Name Field */}
            <div className="mb-3">
              <label className="form-label small fw-semibold text-muted">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0">
                  <User size={18} className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control form-control-lg bg-light border-0 shadow-none px-3"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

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
                  <UserPlus size={20} /> Register Now
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Already have an account?{" "}
              <Link to="/login" className="text-primary fw-bold text-decoration-none hover-underline">
                Sign In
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
          border-top-left-radius: 10px !important;
          border-bottom-left-radius: 10px !important;
        }
        .form-control {
          border-left: none !important;
          border-top-right-radius: 10px !important;
          border-bottom-right-radius: 10px !important;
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

export default Register;