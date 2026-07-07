import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

import Colors from "../constants/Colors";
import InputField from "./InputField";
import CustomButton from "./CustomButton";

import { Subject } from "../types/Subject";
import * as SubjectService from "../services/subjectService";

interface TaskFormProps {
  onSubmit: (
    title: string,
    description: string,
    subjectId: string
  ) => void;
}

export default function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectId, setSubjectId] = useState("");

  useEffect(() => {
    loadSubjects();
  }, []);

  async function loadSubjects() {
    const data = await SubjectService.getSubjects();
    setSubjects(data);

    if (data.length > 0) {
      setSubjectId(data[0].id);
    }
  }

  function handleSubmit() {
    if (!title.trim()) return;
    if (!subjectId) return;

    onSubmit(
      title,
      description,
      subjectId
    );

    setTitle("");
    setDescription("");
  }

  return (
    <View style={styles.container}>

      <InputField
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
      />

      <InputField
        placeholder="Descripción"
        value={description}
        onChangeText={setDescription}
        multiline
        style={styles.description}
      />

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={subjectId}
          onValueChange={setSubjectId}
          style={styles.picker}
        >
          {subjects.map(subject => (
            <Picker.Item
              key={subject.id}
              label={subject.name}
              value={subject.id}
            />
          ))}
        </Picker>
      </View>

      <CustomButton
        title="Agregar tarea"
        onPress={handleSubmit}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    backgroundColor:Colors.surface,
    borderRadius:18,
    padding:18,
    marginBottom:20,
  },

  description:{
    height:90,
    textAlignVertical:"top",
  },

  picker:{
    height:55,
    color:Colors.text,
  },

  pickerContainer: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
},
});