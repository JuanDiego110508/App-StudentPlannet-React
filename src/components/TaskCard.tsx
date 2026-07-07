import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";
import Colors from "../constants/Colors";
import { Task } from "../types/Task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({
  task,
  onToggle,
  onDelete,
}: TaskCardProps) {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.content}
        onPress={() => onToggle(task.id)}
      >
        <Ionicons
          name={
            task.completed
              ? "checkbox"
              : "square-outline"
          }
          size={24}
          color={Colors.primary}
        />

        <View style={styles.info}>
          <Text
            style={[
              styles.title,
              task.completed && styles.completed,
            ]}
          >
            {task.title}
          </Text>

          <Text style={styles.description}>
            {task.description}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onDelete(task.id)}
      >
        <Ionicons
          name="trash"
          size={24}
          color={Colors.danger}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({

card:{
    backgroundColor:Colors.surface,
    padding:18,
    borderRadius:18,
    marginBottom:15,
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    shadowColor:"#000",
    shadowOpacity:0.08,
    shadowRadius:8,

shadowOffset:{
    width:0,
    height:4
},
elevation:3
},

content:{
    flexDirection:"row",
    alignItems:"center",
    flex:1
},

info:{
    marginLeft:15,
    flex:1
},

title:{
    fontSize:17,
    fontWeight:"600",
    color:Colors.text
},

description:{
    marginTop:4,
    fontSize:14,
    color:Colors.textSecondary
},

completed:{
    textDecorationLine:"line-through",
    opacity:0.55
}
});