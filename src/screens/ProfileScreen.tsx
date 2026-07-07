import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import Header from "../components/Header";
import Card from "../components/Card";
import Colors from "../constants/Colors";
import { useTasks } from "../hooks/useTask";
import { useSubjects } from "../hooks/useSubject";

export default function ProfileScreen() {

  const { tasks } = useTasks();
  const { subjects } = useSubjects();

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = tasks.length - completed;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      <Header
        title="Mi Perfil"
        subtitle="Resumen académico"
      />

      <View style={styles.avatarContainer}>

        <View style={styles.avatar}>
          <Ionicons
            name="person"
            size={60}
            color="#FFFFFF"
          />
        </View>

        <Text style={styles.name}>
          Estudiante
        </Text>

        <Text style={styles.subtitle}>
          Student Planner
        </Text>

      </View>

      <Card>

        <View style={styles.row}>

          <Ionicons
            name="book"
            size={24}
            color={Colors.primary}
          />

          <View style={styles.info}>
            <Text style={styles.label}>
              Materias
            </Text>

            <Text style={styles.value}>
              {subjects.length}
            </Text>
          </View>

        </View>

        <View style={styles.separator} />

        <View style={styles.row}>

          <Ionicons
            name="clipboard"
            size={24}
            color="#4F46E5"
          />

          <View style={styles.info}>
            <Text style={styles.label}>
              Total de tareas
            </Text>

            <Text style={styles.value}>
              {tasks.length}
            </Text>
          </View>

        </View>

        <View style={styles.separator} />

        <View style={styles.row}>

          <Ionicons
            name="time"
            size={24}
            color="#F59E0B"
          />

          <View style={styles.info}>
            <Text style={styles.label}>
              Pendientes
            </Text>

            <Text style={styles.value}>
              {pending}
            </Text>
          </View>

        </View>

        <View style={styles.separator} />

        <View style={styles.row}>

          <Ionicons
            name="checkmark-circle"
            size={24}
            color="#22C55E"
          />

          <View style={styles.info}>
            <Text style={styles.label}>
              Completadas
            </Text>

            <Text style={styles.value}>
              {completed}
            </Text>
          </View>

        </View>

      </Card>

      <Text style={styles.version}>
        Student Planner v1.0
      </Text>

    </ScrollView>
  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 20,
    paddingBottom: 100,
  },

  avatarContainer: {
    alignItems: "center",
    marginVertical: 30,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.text,
    marginTop: 15,
  },

  subtitle: {
    color: Colors.textSecondary,
    marginTop: 5,
    fontSize: 16,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },

  info: {
    marginLeft: 15,
    flex: 1,
  },

  label: {
    color: Colors.textSecondary,
    fontSize: 15,
  },

  value: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.text,
    marginTop: 3,
  },

  separator: {
    height: 1,
    backgroundColor: "#E5E7EB",
  },

  version: {
    marginTop: 30,
    textAlign: "center",
    color: Colors.textSecondary,
  },

});