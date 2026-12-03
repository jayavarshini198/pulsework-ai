
import { z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Task title must contain at least 3 characters.")
    .max(100, "Task title cannot exceed 100 characters."),

  description: z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters."),

  category: z.enum(["Work", "Personal", "Study", "Other"], {
    error: "Please select a valid category."
  }),

  priority: z.enum(["Low", "Medium", "High"], {
    error: "Please select a valid priority."
  }),

  status: z.enum(["Pending", "In Progress", "Completed"], {
    error: "Please select a valid status."
  }),

  dueDate: z
    .string()
    .refine(
      (value) =>
        value === "" ||
        (/^\d{4}-\d{2}-\d{2}$/.test(value) &&
          !Number.isNaN(Date.parse(value))),
      "Please enter a valid due date."
    )
});
