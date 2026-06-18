import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import AnnouncementSection from "../components/AnnouncementSection";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  // Core Arrays fetched from your MongoDB backend
  const [tasks, setTasks] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // TODO 13 State: Student Search Queries Tracker
  const [searchQuery, setSearchQuery] = useState("");

  // TODO 14 State: Task Filter Selector Control State
  const [statusFilter, setStatusFilter] = useState("All");

  // Task Creation States
  const [taskForm, setTaskForm] = useState({ title: "", description: "" });
  const [formIsLoading, setFormIsLoading] = useState(false);
  const [formFeedback, setFormFeedback] = useState("");

  // Inline Task Editing States
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", description: "" });

  // 🚨 ADD THIS IMPORT AT THE TOP OF DASHBOARD.JSX
  import { taskService, studentService } from "../services/api";

  // Inside your Dashboard component function body:
  const fetchDashboardData = async () => {
    try {
      // Clean, reusable service calls
      const taskResult = await taskService.getAll();
      setTasks(taskResult.data || []);

      const studentResult = await studentService.getAll();
      setAllStudents(studentResult.data || []);
      setTotalStudentsCount(studentResult.count || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!taskForm.title.trim() || !taskForm.description.trim()) {
      setFormFeedback("Both fields are required.");
      return;
    }
    setFormIsLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...taskForm,
          assignedUser: "650c1a2b3c4d5e6f7a8b9c0d", // Provisional fallback ID mapping
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setFormFeedback("Task saved to MongoDB!");
      setTaskForm({ title: "", description: "" });
      fetchDashboardData();
    } catch (err) {
      setFormFeedback(`${err.message}`);
    } finally {
      setFormIsLoading(false);
    }
  };

  const handleUpdateStatus = async (taskId, currentStatus) => {
    const statusOrder = ["Pending", "In Progress", "Completed"];
    const nextStatus =
      statusOrder[
        (statusOrder.indexOf(currentStatus) + 1) % statusOrder.length
      ];

    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        },
      );
      if (!response.ok) throw new Error("Failed to update status.");
      fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  const startInlineEdit = (task) => {
    setEditingTaskId(task._id || task.id);
    setEditForm({ title: task.title, description: task.description });
  };

  const handleSaveInlineEdit = async (taskId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editForm),
        },
      );
      if (!response.ok) throw new Error("Failed to update task text details.");
      setEditingTaskId(null);
      fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (
      !window.confirm("Are you sure you want to delete this task from MongoDB?")
    )
      return;
    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          method: "DELETE",
        },
      );
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "Failed to remove task.");
      fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  /* =========================================================================
     🎯 TODO 15: SOLUTIONS FOR DATA PROCESSING CHALLENGES (EFFICIENT CODES)
     =========================================================================
  */

  // 1. Finding a specific student: Isolate active user details matching credentials profile
  const foundCurrentStudent = allStudents.find(
    (student) => student.email === user?.email,
  );

  // 2. Locating incomplete tasks using fast array truth assertions
  const incompleteTasks = tasks.filter((task) => task.status !== "Completed");

  // 3. Counting completed tasks cleanly via filter array bounds length evaluation
  const completedTasksCount = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  // 4 & 5. Grouping tasks by status & Generating comprehensive dashboard summaries (.reduce())
  const dashboardMetricsSummary = tasks.reduce(
    (acc, task) => {
      // Grouping logic tally metrics
      if (task.status === "Pending") acc.pendingTasksCount++;
      if (task.status === "In Progress") acc.inProgressCount++;
      if (task.status === "Completed") acc.completedCount++;
      return acc;
    },
    { pendingTasksCount: 0, inProgressCount: 0, completedCount: 0 },
  );

  /* =========================================================================
     🎯 TODO 13 & 14: DYNAMIC SEARCH FILTERS & RE-RENDERING PIPELINES
     =========================================================================
  */

  // TODO 13: Dynamically search students by matching input against Name OR Email fields
  const filteredStudents = allStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // TODO 14: Dynamically filter visible tasks on screen by status flags
  const filteredTasks = tasks.filter((task) => {
    if (statusFilter === "All") return true;
    return task.status === statusFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Upper Dashboard User Profile Card */}
      <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Academic Analytics Portal
          </h1>
          <p className="text-gray-500 text-sm">
            Real-time data pipeline synchronized with MongoDB Atlas cloud
            services.
          </p>
        </div>
        <div className="text-xs bg-blue-50 text-blue-800 p-3.5 rounded-xl border border-blue-100 font-medium space-y-1">
          <p>
            <strong>Logged User:</strong> {user?.name || "Active Student"}
          </p>
          <p>
            <strong>System Role Authority:</strong> {user?.role || "Student"}
          </p>
          <p>
            <strong>Registration Tracking Code:</strong>{" "}
            {foundCurrentStudent?._id || "Syncing..."}
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-100 font-medium">
          ⚠️ Error: {error}
        </div>
      )}

      {/* TODO 15: Display Aggregated Dashboard Summaries across responsive Card nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card title="Total Registered Campus Users">
          <p className="text-3xl font-bold text-blue-600">
            {allStudents.length}
          </p>
        </Card>
        <Card title="Tasks: Pending Queue">
          <p className="text-3xl font-bold text-amber-600">
            {dashboardMetricsSummary.pendingTasksCount}
          </p>
        </Card>
        <Card title="Tasks: In Progress State">
          <p className="text-3xl font-bold text-blue-500">
            {dashboardMetricsSummary.inProgressCount}
          </p>
        </Card>
        <Card title="Tasks: Completed Tallies">
          <p className="text-3xl font-bold text-emerald-600">
            {completedTasksCount} Completed
          </p>
        </Card>
      </div>

      {/* Split Component View Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Task Stream and Creation UI */}
        <div className="lg:col-span-2 space-y-6">
          {/* TODO 14 Component View: Task Filter Selector Interface Widget */}
          <div className="bg-white p-6 border border-gray-200 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-100 pb-4 mb-4">
              <h2 className="text-base font-bold text-gray-900">
                Task Ledger Index ({filteredTasks.length})
              </h2>

              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Status Filter:
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-xs bg-gray-50 border border-gray-200 rounded-lg p-2 focus:outline-hidden font-medium text-gray-700 cursor-pointer"
                >
                  <option value="All">All Workspace Items</option>
                  <option value="Pending">Pending Only</option>
                  <option value="In Progress">In Progress Only</option>
                  <option value="Completed">Completed Only</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center py-6">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredTasks.length === 0 ? (
              <p className="text-xs text-gray-400 py-6 text-center">
                No tasks match your selected status criteria filter values.
              </p>
            ) : (
              <div className="space-y-3">
                {filteredTasks.map((task) => {
                  const currentId = task._id || task.id;
                  const isEditing = editingTaskId === currentId;

                  return (
                    <div
                      key={currentId}
                      className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex flex-col justify-between gap-3 hover:border-gray-200 transition-colors"
                    >
                      {isEditing ? (
                        <div className="space-y-2 flex-grow">
                          <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                title: e.target.value,
                              })
                            }
                            className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-blue-500"
                          />
                          <textarea
                            value={editForm.description}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                description: e.target.value,
                              })
                            }
                            className="w-full text-xs bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-blue-500 resize-none"
                            rows="2"
                          />
                        </div>
                      ) : (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900">
                            {task.title}
                          </h4>
                          <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                            {task.description}
                          </p>
                        </div>
                      )}

                      <div className="flex justify-between items-center border-t border-gray-100/70 pt-2 mt-1">
                        <div className="flex gap-2">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => handleSaveInlineEdit(currentId)}
                                className="text-xs bg-emerald-600 text-white px-2.5 py-1 rounded-md font-medium cursor-pointer"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingTaskId(null)}
                                className="text-xs bg-gray-200 text-gray-700 px-2.5 py-1 rounded-md font-medium cursor-pointer"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startInlineEdit(task)}
                                className="text-xs text-blue-600 hover:underline font-medium cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteTask(currentId)}
                                className="text-xs text-red-500 hover:underline font-medium cursor-pointer"
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>

                        <button
                          onClick={() =>
                            handleUpdateStatus(currentId, task.status)
                          }
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md cursor-pointer transition ${
                            task.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : task.status === "In Progress"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {task.status || "Pending"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-white p-6 border border-gray-200 rounded-2xl shadow-xs">
            <h2 className="text-base font-bold text-gray-900 mb-1">
              Create New Academic Task
            </h2>
            <p className="text-xs text-gray-500 mb-4">
              Store task records into your MongoDB collection clusters.
            </p>
            {formFeedback && (
              <div className="mb-4 p-3 bg-blue-50 text-blue-700 text-xs rounded-xl font-medium">
                {formFeedback}
              </div>
            )}

            <form onSubmit={handleCreateTask} className="space-y-4">
              <input
                type="text"
                placeholder="Task Title"
                value={taskForm.title}
                onChange={(e) =>
                  setTaskForm({ ...taskForm, title: e.target.value })
                }
                className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-hidden focus:border-blue-500"
              />
              <textarea
                placeholder="Instructions description..."
                rows="2"
                value={taskForm.description}
                onChange={(e) =>
                  setTaskForm({ ...taskForm, description: e.target.value })
                }
                className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-hidden focus:border-blue-500 resize-none"
              />
              <button
                type="submit"
                disabled={formIsLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-xl cursor-pointer"
              >
                {formIsLoading ? "Saving..." : "Deploy Task"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Sidebar: TODO 13 Student Lookup & System Notifications */}
        <div className="space-y-6 w-full">
          {/* TODO 13 UI Element: Student Dynamic Look-Up Search Directory Panel */}
          <div className="bg-white p-6 border border-gray-200 rounded-2xl shadow-xs">
            <h2 className="text-base font-bold text-gray-900 mb-1">
              Student Directories Registry
            </h2>
            <p className="text-xs text-gray-400 mb-3">
              Query campus active user pools using live text parsing.
            </p>

            <input
              type="text"
              placeholder="🔍 Search users by name or email ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-hidden focus:border-blue-500 transition-colors mb-3 text-gray-700 font-medium"
            />

            <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
              {filteredStudents.length === 0 ? (
                <p className="text-[11px] text-gray-400 py-4 text-center">
                  No matching student profile logs isolated.
                </p>
              ) : (
                filteredStudents.map((student) => (
                  <div
                    key={student._id || student.id}
                    className="p-3 bg-gray-50 border border-gray-100 rounded-xl hover:border-gray-200 transition-all"
                  >
                    <p className="text-xs font-bold text-gray-800">
                      {student.name}
                    </p>
                    <p className="text-[10px] text-gray-400 font-medium truncate mt-0.5">
                      {student.email}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="w-full">
            <AnnouncementSection />
          </div>
        </div>
      </div>
    </div>
  );
};;;;

export default Dashboard;
