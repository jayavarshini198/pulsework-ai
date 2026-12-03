
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import Button from "../components/Button";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(
      localStorage.getItem("pulseworkTasks") || "[]"
    );
    setTasks(savedTasks);
  }, []);

  const user = JSON.parse(
    localStorage.getItem("pulseworkUser") || "{}"
  );

  function updateTasks(updatedTasks) {
    setTasks(updatedTasks);
    localStorage.setItem(
      "pulseworkTasks",
      JSON.stringify(updatedTasks)
    );
  }

  function handleDelete(id) {
    updateTasks(tasks.filter((task) => task.id !== id));
  }

  function handleStatusChange(id, newStatus) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, status: newStatus } : task
    );

    updateTasks(updatedTasks);
  }

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const stats = [
    { label: "Total Tasks", value: tasks.length },
    { label: "Pending", value: pending },
    { label: "In Progress", value: inProgress },
    { label: "Completed", value: completed }
  ];

  return (
    <div className="flex min-h-screen bg-[#F3F2EC] text-[#34372D]">

      <Sidebar />

      <main className="min-w-0 flex-1 px-6 py-8 sm:px-8 lg:px-12 lg:py-12">

        {/* Dashboard Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-6">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#81734F]">
              Your Workspace
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#34372D]">
              Welcome, {user.name || "User"}
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#77786F]">
              Here's an overview of your tasks and progress.
            </p>
          </div>

          <Link to="/create-task">
            <Button>+ Create Task</Button>
          </Link>

        </div>

        {/* Statistics */}
        <section className="mb-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#DDDCD2] bg-white p-7 shadow-[0_3px_15px_rgba(40,48,28,0.03)]"
            >
              <p className="text-sm font-medium text-[#77786F]">
                {stat.label}
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#81734F]">
                {stat.value}
              </h2>
            </div>
          ))}

        </section>

        {/* Tasks Section */}
        <section>

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#34372D]">
                Your Tasks
              </h2>

              <p className="mt-2 text-sm text-[#77786F]">
                Manage and track your daily work.
              </p>
            </div>

            <span className="rounded-md bg-[#E9E8DF] px-4 py-2 text-xs font-medium text-[#81734F]">
              {tasks.length} Tasks
            </span>

          </div>

          {tasks.length === 0 ? (

            /* Empty State */
            <div className="rounded-xl border border-dashed border-[#C9C5B5] bg-white px-6 py-16 text-center">

              <h3 className="text-xl font-semibold text-[#34372D]">
                No tasks yet
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#77786F]">
                Your workspace is ready. Create your first task to get started.
              </p>

              <Link to="/create-task" className="mt-7 inline-block">
                <Button>Create Your First Task</Button>
              </Link>

            </div>

          ) : (

            /* Task Cards */
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              ))}

            </div>

          )}

        </section>

      </main>
    </div>
  );
}

export default Dashboard;
