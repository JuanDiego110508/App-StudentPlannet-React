import AsyncStorage from "@react-native-async-storage/async-storage";
import { Subject } from "../types/Subject";

const STORAGE_KEY = "@studentplanner_subjects";

export async function saveSubjects(subjects: Subject[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
}

export async function loadSubjects(): Promise<Subject[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
}