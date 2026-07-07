import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "../types/Task";

const STORAGE_KEY = "@studentplanner_tasks";

export async function saveTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export async function loadTasks(): Promise<Task[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
}