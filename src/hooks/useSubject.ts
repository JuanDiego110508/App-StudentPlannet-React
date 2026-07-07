import { useEffect, useState } from "react";
import { Subject } from "../types/Subject";

import {
  createSubject,
  getSubjects,
  removeSubject,
} from "../services/subjectService";

export function useSubjects() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getSubjects();
    setSubjects(data);
    setLoading(false);
  }

  async function addSubject(
    name: string,
    teacher: string,
    color: string
  ) {
    const newSubject: Subject = {
      id: Date.now().toString(),
      name,
      teacher,
      color,
    };

    const updatedSubjects = await createSubject(newSubject);

    setSubjects(updatedSubjects);
  }

  async function deleteSubject(id: string) {
    const updatedSubjects = await removeSubject(id);

    setSubjects(updatedSubjects);
  }

  return {
    subjects,
    loading,
    addSubject,
    deleteSubject,
  };
}