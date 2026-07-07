import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import Colors from "../constants/Colors";

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
}

export default function CustomButton({
  title,
  onPress,
  loading = false,
}: CustomButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

button:{
    backgroundColor:Colors.primary,

    paddingVertical:16,

    borderRadius:14,

    alignItems:"center",

    shadowColor:"#000",

    shadowOpacity:0.15,

    shadowRadius:8,

    shadowOffset:{
        width:0,
        height:4
    },

    elevation:5
},

text:{
    color:"#FFF",

    fontWeight:"700",

    fontSize:16
}

});