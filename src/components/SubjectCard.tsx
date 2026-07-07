import React from "react";
import {View, Text, TouchableOpacity, StyleSheet,} from "react-native";

import { Subject } from "../types/Subject";
import Colors from "../constants/Colors";
import Card from "./Card";

interface SubjectCardProps {
  subject: Subject;
  onDelete: (id: string) => void;
}

export default function SubjectCard({
  subject,
  onDelete,
}: SubjectCardProps) {
  return (
    <Card style={styles.card}>
      <View
        style={[
          styles.colorBar,
          { backgroundColor: subject.color },
        ]}
      />

      <View style={styles.info}>
        <Text style={styles.name}>{subject.name}</Text>

        <Text style={styles.teacher}>
          👨‍🏫 {subject.teacher}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => onDelete(subject.id)}
      >
        <Text style={styles.delete}>🗑️</Text>
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  colorBar: {
    width: 8,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text,
  },

  teacher: {
    marginTop: 5,
    color: Colors.textSecondary,
    fontSize: 14,
  },

  delete: {
    fontSize: 22,
  },
});