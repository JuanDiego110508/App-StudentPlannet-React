import React from "react";
import {View, StyleSheet, ViewProps} from "react-native";

import Colors from "../constants/Colors";

interface CardProps extends ViewProps {}

export default function Card({
  children,
  style,
  ...props
}: CardProps) {
  return (
    <View
      style={[styles.card, style]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 3,
  },
});