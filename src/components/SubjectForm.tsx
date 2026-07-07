import React, { useState } from "react";
import {View, StyleSheet, Text, TouchableOpacity} from "react-native";

import Colors from "../constants/Colors";
import InputField from "./InputField";
import CustomButton from "./CustomButton";

interface SubjectFormProps {
  onSubmit: (
    name: string,
    teacher: string,
    color: string
  ) => void;
}

const COLORS = [
  "#2563EB",
  "#22C55E",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
];

export default function SubjectForm({onSubmit,}: SubjectFormProps) {
  const [name, setName] = useState("");
  const [teacher, setTeacher] = useState("");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  function handleSubmit() {
    if (!name.trim() || !teacher.trim()) return;

    onSubmit(name, teacher, selectedColor);

    setName("");
    setTeacher("");
    setSelectedColor(COLORS[0]);
  }

  return (
    <View style={styles.container}>
      <InputField
        placeholder="Nombre de la materia"
        value={name}
        onChangeText={setName}
      />

      <InputField
        placeholder="Profesor"
        value={teacher}
        onChangeText={setTeacher}
      />

      <Text style={styles.label}>Color de la materia</Text>

      <View style={styles.colorsContainer}>
        {COLORS.map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorButton,
              { backgroundColor: color },
              selectedColor === color && styles.selectedColor,
            ]}
            onPress={() => setSelectedColor(color)}
          />
        ))}
      </View>

      <CustomButton
        title="Agregar materia"
        onPress={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 3,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 12,
  },

  colorsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  colorButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },

  selectedColor: {
    borderWidth: 3,
    borderColor: Colors.text,
  },
});