import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Ionicons from "@expo/vector-icons/Ionicons";

import Colors from "../constants/Colors";
import Header from "../components/Header";
import { useTasks } from "../hooks/useTask";
import { RootTabParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<any>;

export default function HomeScreen({ navigation }: Props) {

  const { tasks } = useTasks();

  const statistics = useMemo(() => {

    const completed = tasks.filter(task => task.completed).length;

    const pending = tasks.length - completed;

    return {
      total: tasks.length,
      completed,
      pending,
    };

  }, [tasks]);

  return (
    <View style={styles.container}>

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
          Administrar tareas
        </Text>

      </TouchableOpacity>

    </View>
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

  cardContainer: {
    marginTop: 20,
    gap: 15,
  },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 22,
    alignItems: "center",
    elevation: 2,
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
    marginTop: 35,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },

});