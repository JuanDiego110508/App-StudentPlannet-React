import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Colors from "../constants/Colors";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Perfil</Text>

      <Text style={styles.info}>
        Nombre: Juan Diego Londoño Rodríguez
      </Text>

      <Text style={styles.info}>
        Programa: ADSO - SENA
      </Text>

      <Text style={styles.info}>
        Proyecto: Student Planner
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 30,
  },

  info: {
    fontSize: 18,
    marginBottom: 12,
    color: Colors.text,
  },
});