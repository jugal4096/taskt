import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { FaTasks, FaClock, FaCheckCircle, FaFire } from "react-icons/fa";

import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import API from "./services/api";

function App() {

  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const pending = tasks.filter(t => t.status === "Pending").length;
  const completed = tasks.filter(t => t.status === "Completed").length;
  const high = tasks.filter(t => t.priority === "High").length;

  return (
    <div className="container">

      <Navbar />

      <div className="mb-4">

        <h1 className="app-title">
          Task Dashboard
        </h1>

        <p className="subtitle">
          Manage your daily work efficiently.
        </p>

      </div>

      <div className="row">

        <div className="col-md-3">
          <div className="stats-card blue">
            <h5><FaTasks /> Total Tasks</h5>
            <h2>{tasks.length}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="stats-card orange">
            <h5><FaClock /> Pending</h5>
            <h2>{pending}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="stats-card green">
            <h5><FaCheckCircle /> Completed</h5>
            <h2>{completed}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="stats-card red">
            <h5><FaFire /> High Priority</h5>
            <h2>{high}</h2>
          </div>
        </div>

      </div>

      <div className="row mt-4">

        <div className="col-lg-4">

          <TaskForm
            fetchTasks={fetchTasks}
          />

        </div>

        <div className="col-lg-8">

          <TaskList
            tasks={tasks}
            fetchTasks={fetchTasks}
          />

        </div>

      </div>

    </div>
  );
}

export default App;