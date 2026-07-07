import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";

import Colors from "../constants/Colors";
import CustomButton from "./CustomButton";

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

  function handleSubmit() {
    if (!title.trim()) return;

    onSubmit(title, description, "1");

    setTitle("");
    setDescription("");
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Título de la tarea"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Descripción"
        value={description}
        onChangeText={setDescription}
        style={[styles.input, styles.description]}
        multiline
      />

      <CustomButton
        title="Agregar tarea"
        onPress={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({

container:{
    backgroundColor:"#FFF",
    padding:18,
    borderRadius:18,
    marginBottom:22,
    shadowColor:"#000",
    shadowOpacity:0.08,
    shadowRadius:8,

    shadowOffset:{
    width:0,
    height:4
    },
    elevation:3
},

input:{
    borderWidth:1,
    borderColor:Colors.border,
    borderRadius:12,
    paddingHorizontal:14,
    paddingVertical:12,
    fontSize:16,
    marginBottom:15,
    backgroundColor:"#FAFAFA"
},
description:{
    height:90,
    textAlignVertical:"top"
}
});