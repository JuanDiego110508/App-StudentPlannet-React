import React from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  ActivityIndicator,
} from "react-native";

import Header from "../components/Header";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

import Colors from "../constants/Colors";
import { useTasks } from "../hooks/useTask";

export default function TasksScreen() {
  const {
    tasks,
    loading,
    addTask,
    completeTask,
    deleteTask,
  } = useTasks();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color={Colors.primary}
        />
      </View>
    );
  }

  return (
  <View style={styles.container}>
  <Header
    title="Mis tareas"
    subtitle="Organiza todas tus actividades."
  />

  <TaskForm onSubmit={addTask} />

  <FlatList
    style={{ flex: 1 }}
    data={tasks}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <TaskCard
        task={item}
        onToggle={completeTask}
        onDelete={deleteTask}
      />
    )}
    ListEmptyComponent={
      <Text style={styles.emptyText}>
        No hay tareas registradas.
      </Text>
    }
    contentContainerStyle={styles.listContent}
    showsVerticalScrollIndicator={false}
  />
</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },

  listContent: {
    paddingBottom: 120,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    marginTop: 50,
    textAlign: "center",
    color: Colors.textSecondary,
    fontSize: 16,
  },
});