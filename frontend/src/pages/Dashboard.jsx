import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
  Plus, 
  Trash2, 
  CheckCircle, 
  Circle, 
  LogOut, 
  ClipboardList, 
  LayoutDashboard,
  Clock,
  User,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Dashboard = ({ setUser }) => {
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ NEW STATES
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { 
          headers: { Authorization: `Bearer ${userInfo.token}` } 
        };

        const profileRes = await axios.get(
          "http://localhost:5000/api/auth/profile",
          config
        );
        setProfile(profileRes.data);

        const taskRes = await axios.get(
          "http://localhost:5000/api/tasks",
          config
        );
        setTasks(taskRes.data);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (userInfo) fetchData();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.post(
        "http://localhost:5000/api/tasks",
        { title, description },
        config
      );
      setTasks([data, ...tasks]);
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, config);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const toggleComplete = async (task) => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.put(
        `http://localhost:5000/api/tasks/${task._id}`, 
        { completed: !task.completed }, 
        config
      );
      setTasks(tasks.map((t) => (t._id === task._id ? data : t)));
    } catch (error) {
      console.error(error);
    }
  };

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    navigate("/login");
  };

  // ✅ FILTER + SEARCH LOGIC
  const filteredTasks = tasks
    .filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(task => {
      if (filterStatus === "completed") return task.completed;
      if (filterStatus === "pending") return !task.completed;
      return true;
    });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };

  return (
    <div className="min-vh-100 bg-light pb-5">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow-sm px-4">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <span className="navbar-brand d-flex align-items-center gap-2 fw-bold">
              <LayoutDashboard size={24} className="text-primary" />
              TaskFlow
            </span>

            {profile && (
              <div className="text-light small d-flex align-items-center gap-2">
                <User size={16} />
                <span>
                  {profile.name} ({profile.email})
                </span>
              </div>
            )}
          </div>

          <button 
            className="btn btn-outline-light btn-sm d-flex align-items-center gap-2" 
            onClick={logoutHandler}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <div className="container">
        <div className="row g-4">
          
          {/* Left Sidebar */}
          <div className="col-lg-4">

            {/* Stats */}
            <div className="card border-0 shadow-sm mb-4 rounded-4">
              <div className="card-body bg-primary text-white p-4">
                <h5 className="opacity-75 mb-3">Your Progress</h5>
                <h2 className="display-6 fw-bold">{stats.completed} Completed</h2>
                <span className="badge bg-white text-primary rounded-pill px-3">
                  {stats.total} Total | {stats.pending} Pending
                </span>
              </div>
            </div>

            {/* Create Task */}
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h4 className="fw-bold mb-3">
                <Plus size={20} className="text-primary me-2" /> Create Task
              </h4>
              <form onSubmit={createTask}>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Task title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <textarea
                  className="form-control mb-3"
                  rows="3"
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary w-100">
                  Add Task
                </button>
              </form>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-lg-8">

            {/* Search + Filter */}
            <div className="card border-0 shadow-sm rounded-4 p-3 mb-4">
              <div className="row g-3 align-items-center">
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search tasks..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-md-6 text-md-end">
                  <div className="btn-group">
                    <button 
                      className={`btn btn-sm ${filterStatus === "all" ? "btn-primary" : "btn-outline-primary"}`}
                      onClick={() => setFilterStatus("all")}
                    >
                      All
                    </button>
                    <button 
                      className={`btn btn-sm ${filterStatus === "completed" ? "btn-success" : "btn-outline-success"}`}
                      onClick={() => setFilterStatus("completed")}
                    >
                      Completed
                    </button>
                    <button 
                      className={`btn btn-sm ${filterStatus === "pending" ? "btn-warning" : "btn-outline-warning"}`}
                      onClick={() => setFilterStatus("pending")}
                    >
                      Pending
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Task List */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
                <ClipboardList size={60} className="text-muted mx-auto mb-3 opacity-25" />
                <h5>No matching tasks</h5>
              </div>
            ) : (
              <AnimatePresence>
                {filteredTasks.map((task) => (
                  <motion.div 
                    key={task._id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="card border-0 shadow-sm rounded-4 mb-3"
                  >
                    <div className="card-body d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <button 
                          className="btn p-0 border-0"
                          onClick={() => toggleComplete(task)}
                        >
                          {task.completed ? 
                            <CheckCircle size={24} className="text-success" /> : 
                            <Circle size={24} className="text-muted" />
                          }
                        </button>
                        <div>
                          <h6 className={`mb-1 ${task.completed ? "text-decoration-line-through text-muted" : ""}`}>
                            {task.title}
                          </h6>
                          <small className="text-muted">{task.description}</small>
                        </div>
                      </div>

                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteTask(task._id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
