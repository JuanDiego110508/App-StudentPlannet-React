import { useEffect, useState } from "react";
import { Task } from "../types/Task";

import {
  getTasks,
  createTask,
  removeTask,
  toggleTask,
} from "../services/taskService";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const data = await getTasks();
    setTasks(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function addTask(
    title: string,
    description: string,
    subjectId: string
  ) {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      subjectId,
      completed: false,
    };

    const updatedTasks = await createTask(newTask);
    setTasks(updatedTasks);
  }

  async function deleteTask(id: string) {
    const updatedTasks = await removeTask(id);
    setTasks(updatedTasks);
  }

  async function completeTask(id: string) {
    const updatedTasks = await toggleTask(id);
    setTasks(updatedTasks);
  }

  return {
    tasks,
    loading,
    addTask,
    deleteTask,
    completeTask,
  };
}