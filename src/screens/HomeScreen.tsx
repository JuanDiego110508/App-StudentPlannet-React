import React, { useMemo } from "react";
import {View, Text, StyleSheet, TouchableOpacity, ScrollView,} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Ionicons from "@expo/vector-icons/Ionicons";

import Colors from "../constants/Colors";
import Header from "../components/Header";
import { useTasks } from "../hooks/useTask";
import { useSubjects } from "../hooks/useSubject";

type Props = NativeStackScreenProps<any>;

export default function HomeScreen({ navigation }: Props) {

  const { tasks } = useTasks();

  const { subjects } = useSubjects();

  const statistics = useMemo(() => {

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = tasks.length - completed;

  return {
    total: tasks.length,
    completed,
    pending,
    subjects: subjects.length,
  };
}, [tasks, subjects]);

  return (
    <ScrollView
    style={styles.container}
    contentContainerStyle={styles.content} 
    showsVerticalScrollIndicator={false}>


      <Header
        title="Student Planner"
        subtitle="Organiza tu vida académica."
        />

      <View style={styles.cardContainer}>

        <StatisticCard
          title="Pendientes"
          value={statistics.pending}
          color="#F59E0B"
          icon="time-outline"
          />

        <StatisticCard
          title="Completadas"
          value={statistics.completed}
          color="#22C55E"
          icon="checkmark-circle"
          />

        <StatisticCard
          title="Total"
          value={statistics.total}
          color="#4F46E5"
          icon="clipboard"
          />

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Tasks")}
      >

        <Ionicons
          name="checkbox"
          size={22}
          color="#FFFFFF"
        />

        <Text style={styles.buttonText}>
          Ver mis tareas
        </Text>

      </TouchableOpacity>

    </ScrollView>
  );
}

interface StatisticCardProps {
  title: string;
  value: number;
  color: string;
  icon: keyof typeof Ionicons.glyphMap;
}

function StatisticCard({
  title,
  value,
  color,
  icon,
}: StatisticCardProps) {

  return (

    <View style={styles.card}>

      <Ionicons
        name={icon}
        size={34}
        color={color}
      />

      <Text style={styles.cardValue}>
        {value}
      </Text>

      <Text style={styles.cardTitle}>
        {title}
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },

  content: {
    paddingBottom: 40,
  },

  cardContainer: {
    marginTop: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: Colors.surface,
    borderRadius: 18,
    paddingVertical: 24,
    alignItems: "center",
    marginBottom: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },

  cardValue: {
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 10,
    color: Colors.text,
  },

  cardTitle: {
    marginTop: 6,
    fontSize: 15,
    color: Colors.textSecondary,
  },

  button: {
    marginTop: 25,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
      elevation: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },

});