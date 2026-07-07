import React from "react";
import { View, Text, StyleSheet } from "react-native";

import Colors from "../constants/Colors";
import { Subject } from "../types/Subject";

interface SubjectCardProps {
  subject: Subject;
}

export default function SubjectCard({
  subject,
}: SubjectCardProps) {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.color,
          { backgroundColor: subject.color },
        ]}
      />

      <View>
        <Text style={styles.name}>
          {subject.name}
        </Text>

        <Text style={styles.teacher}>
          {subject.teacher}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  color: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 14,
  },

  name: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.text,
  },

  teacher: {
    color: Colors.textSecondary,
    marginTop: 2,
  },
});