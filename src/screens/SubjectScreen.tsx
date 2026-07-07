import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Colors from "../constants/Colors";

export default function SubjectsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Materias</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.primary,
  },
});