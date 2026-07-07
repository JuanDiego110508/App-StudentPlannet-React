import { Subject } from "../types/Subject";
import {
  loadSubjects,
  saveSubjects,
} from "../storage/subjectStorage";

export async function getSubjects(): Promise<Subject[]> {
  return await loadSubjects();
}

export async function createSubject(
  subject: Subject
): Promise<Subject[]> {
  const subjects = await loadSubjects();

  const updatedSubjects = [...subjects, subject];

  await saveSubjects(updatedSubjects);

  return updatedSubjects;
}

export async function removeSubject(
  id: string
): Promise<Subject[]> {
  const subjects = await loadSubjects();

  const updatedSubjects = subjects.filter(
    subject => subject.id !== id
  );

  await saveSubjects(updatedSubjects);

  return updatedSubjects;
}