import React from "react";
import {
  TextInput,
  StyleSheet,
  TextInputProps,
} from "react-native";

import Colors from "../constants/Colors";

interface InputFieldProps extends TextInputProps {}

export default function InputField({
  style,
  ...props
}: InputFieldProps) {
  return (
    <TextInput
      {...props}
      style={[styles.input, style]}
      placeholderTextColor={Colors.textSecondary}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.text,
    marginBottom: 14,
  },
});