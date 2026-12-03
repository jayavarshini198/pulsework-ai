
function TaskCard({ task, onDelete, onStatusChange }) {
  const priorityStyle = {
    High: "bg-red-900/30 text-red-300",
    Medium: "bg-gold/20 text-sage",
    Low: "bg-sage/15 text-sage"
  };

  return (
    <div className="rounded-xl border border-sage/15 bg-forest p-5 transition hover:border-gold/50">

      <div className="mb-4 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            priorityStyle[task.priority] || priorityStyle.Medium
          }`}
        >
          {task.priority} Priority
        </span>

        <button
          onClick={() => onDelete(task.id)}
          className="text-xl text-sage/50 transition hover:text-red-300"
          title="Delete task"
          aria-label="Delete task"
        >
          ×
        </button>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-sage">
        {task.title}
      </h3>

      <p className="mb-5 text-sm leading-6 text-sage/60">
        {task.description || "No description added."}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sage/10 pt-4">

        <span className="text-xs text-sage/70">
          {task.category}
        </span>

        <span className="text-xs text-sage/60">
          Due: {task.dueDate || "Not set"}
        </span>

      </div>

      <select
        value={task.status}
        onChange={(e) => onStatusChange(task.id, e.target.value)}
        className="mt-4 w-full rounded-lg border border-sage/20 bg-olive px-3 py-2 text-sm text-sage outline-none focus:border-gold"
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

    </div>
  );
}

export default TaskCard;
