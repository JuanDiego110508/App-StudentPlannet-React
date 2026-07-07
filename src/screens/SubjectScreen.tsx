import React, { useEffect, useState } from "react";
import {View, FlatList, Alert, StyleSheet,} from "react-native";

import Header from "../components/Header";
import SubjectForm from "../components/SubjectForm";
import SubjectCard from "../components/SubjectCard";

import { Subject } from "../types/Subject";

import * as SubjectService from "../services/subjectService";

export default function SubjectsScreen() {
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    loadSubjects();
  }, []);

  async function loadSubjects() {
    const data = await SubjectService.getSubjects();
    setSubjects(data);
  }

  async function handleCreate(
  name: string,
  teacher: string,
  color: string
) {
  await SubjectService.createSubject({
    id: Date.now().toString(),
    name,
    teacher,
    color,
  });

  loadSubjects();
}

  function confirmDelete(id: string) {
    Alert.alert(
      "Eliminar materia",
      "¿Deseas eliminar esta materia?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            await SubjectService.removeSubject(id);
            loadSubjects();
          },
        },
      ]
    );
  }

  return (
  <FlatList
    data={subjects}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <SubjectCard
        subject={item}
        onDelete={confirmDelete}
      />
    )}
    ListHeaderComponent={
      <>
        <Header
          title="📚 Materias"
          subtitle="Administra tus materias"
        />

        <SubjectForm
          onSubmit={handleCreate}
        />
      </>
    }
    contentContainerStyle={styles.container}
    showsVerticalScrollIndicator={false}
  />
  
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 120,
  },
});