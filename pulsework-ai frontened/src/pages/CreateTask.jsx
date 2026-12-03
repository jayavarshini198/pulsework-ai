
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Sidebar from "../components/Sidebar";
import Button from "../components/Button";
import { taskSchema } from "../schemas/taskSchema";

function CreateTask() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(taskSchema),
    mode: "onTouched",
    defaultValues: {
      title: "",
      description: "",
      category: "Work",
      priority: "Medium",
      status: "Pending",
      dueDate: ""
    }
  });

  function handleCreateTask(data) {
    const newTask = {
      id: Date.now(),
      title: data.title.trim(),
      description: data.description.trim(),
      category: data.category,
      priority: data.priority,
      status: data.status,
      dueDate: data.dueDate
    };

    const existingTasks = JSON.parse(
      localStorage.getItem("pulseworkTasks") || "[]"
    );

    localStorage.setItem(
      "pulseworkTasks",
      JSON.stringify([...existingTasks, newTask])
    );

    navigate("/dashboard");
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-[#DDDCD2] bg-[#F8F7F2] px-4 py-3 text-sm text-[#34372D] outline-none transition placeholder:text-[#A09F95] focus:border-[#81734F] focus:ring-2 focus:ring-[#81734F]/10";

  const labelClass =
    "block text-sm font-medium text-[#34372D]";

  const errorClass =
    "mt-2 text-xs text-red-600";

  return (
    <div className="flex min-h-screen bg-[#F3F2EC] text-[#34372D]">

      <Sidebar />

      <main className="min-w-0 flex-1 px-6 py-8 sm:px-8 md:py-12">

        <div className="mx-auto max-w-3xl">

          {/* Page Heading */}
          <div className="mb-9">

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#81734F]">
              Workspace
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#34372D]">
              Create New Task
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#77786F]">
              Add the details below to organize your work.
            </p>

          </div>

          {/* Task Form */}
          <form
            onSubmit={handleSubmit(handleCreateTask)}
            className="space-y-7 rounded-2xl border border-[#DDDCD2] bg-white p-6 shadow-[0_3px_15px_rgba(40,48,28,0.03)] sm:p-8"
          >

            {/* Task Title */}
            <div>
              <label htmlFor="title" className={labelClass}>
                Task Title *
              </label>

              <input
                id="title"
                type="text"
                placeholder="Enter task title"
                {...register("title")}
                className={inputClass}
              />

              {errors.title && (
                <p className={errorClass}>
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className={labelClass}>
                Description
              </label>

              <textarea
                id="description"
                rows={4}
                placeholder="Describe your task..."
                {...register("description")}
                className={`${inputClass} resize-y`}
              />

              {errors.description && (
                <p className={errorClass}>
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Category and Priority */}
            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <label htmlFor="category" className={labelClass}>
                  Category *
                </label>

                <select
                  id="category"
                  {...register("category")}
                  className={inputClass}
                >
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Study">Study</option>
                  <option value="Other">Other</option>
                </select>

                {errors.category && (
                  <p className={errorClass}>
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="priority" className={labelClass}>
                  Priority *
                </label>

                <select
                  id="priority"
                  {...register("priority")}
                  className={inputClass}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>

                {errors.priority && (
                  <p className={errorClass}>
                    {errors.priority.message}
                  </p>
                )}
              </div>

              {/* Status */}
              <div>
                <label htmlFor="status" className={labelClass}>
                  Status *
                </label>

                <select
                  id="status"
                  {...register("status")}
                  className={inputClass}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                {errors.status && (
                  <p className={errorClass}>
                    {errors.status.message}
                  </p>
                )}
              </div>

              {/* Due Date */}
              <div>
                <label htmlFor="dueDate" className={labelClass}>
                  Due Date
                </label>

                <input
                  id="dueDate"
                  type="date"
                  {...register("dueDate")}
                  className={inputClass}
                />

                {errors.dueDate && (
                  <p className={errorClass}>
                    {errors.dueDate.message}
                  </p>
                )}
              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 border-t border-[#EAE9E1] pt-6">

              <Button
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Save Task"}
              </Button>

              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="rounded-lg border border-[#DDDCD2] px-6 py-3 text-sm font-semibold text-[#34372D] transition hover:bg-[#F3F2EC]"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </main>
    </div>
  );
}

export default CreateTask;
