import { Task } from "../types/Task";
import { loadTasks, saveTasks } from "../storage/taskStorage";

export async function getTasks(): Promise<Task[]> {
  return await loadTasks();
}

export async function createTask(task: Task): Promise<Task[]> {
  const tasks = await loadTasks();

  const updatedTasks = [...tasks, task];

  await saveTasks(updatedTasks);

  return updatedTasks;
}

export async function removeTask(id: string): Promise<Task[]> {
  const tasks = await loadTasks();

  const updatedTasks = tasks.filter(task => task.id !== id);

  await saveTasks(updatedTasks);

  return updatedTasks;
}

export async function toggleTask(id: string): Promise<Task[]> {
  const tasks = await loadTasks();

  const updatedTasks = tasks.map(task =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  await saveTasks(updatedTasks);

  return updatedTasks;
}