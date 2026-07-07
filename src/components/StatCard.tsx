import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Card from "./Card";
import Colors from "../constants/Colors";

interface StatCardProps {
  title: string;
  value: number;
  color: string;
}

export default function StatCard({
  title,
  value,
  color,
}: StatCardProps) {
  return (
    <Card style={styles.card}>
      <View
        style={[
          styles.indicator,
          { backgroundColor: color },
        ]}
      />

      <Text style={styles.value}>{value}</Text>

      <Text style={styles.title}>{title}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: "center",
    margin: 6,
  },

  indicator: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginBottom: 10,
  },

  value: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.text,
  },

  title: {
    marginTop: 6,
    color: Colors.textSecondary,
    fontSize: 14,
  },
});