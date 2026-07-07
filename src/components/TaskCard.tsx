import React from "react";
import {View, Text, TouchableOpacity, StyleSheet,} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import Colors from "../constants/Colors";
import Card from "./Card";

import { Task } from "../types/Task";
import { useSubjects } from "../hooks/useSubject";

interface Props{
  task:Task;
  onToggle:(id:string)=>void;
  onDelete:(id:string)=>void;
}

export default function TaskCard({
  task,
  onToggle,
  onDelete,
}:Props){

  const { subjects } = useSubjects();

  const subject = subjects.find(
    item => item.id === task.subjectId
  );

  return(

    <Card>

      <TouchableOpacity
        style={styles.content}
        onPress={()=>onToggle(task.id)}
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

          {subject && (

            <View
              style={[
                styles.subjectBadge,
                {
                  backgroundColor:subject.color
                }
              ]}
            >

              <Text style={styles.subjectText}>
                {subject.name}
              </Text>

            </View>

          )}

          <Text
            style={[
              styles.title,
              task.completed &&
              styles.completed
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
        onPress={()=>onDelete(task.id)}
      >
        <Ionicons
          name="trash"
          size={24}
          color={Colors.danger}
        />
      </TouchableOpacity>

    </Card>

  );
}

const styles=StyleSheet.create({

content:{
  flexDirection:"row",
  flex:1,
  alignItems:"center"
},

info:{
  marginLeft:15,
  flex:1
},

subjectBadge:{
    alignSelf:"flex-start",
    paddingHorizontal:12,
    paddingVertical:5,
    borderRadius:20,
    marginBottom:10,
},

subjectText:{
    color:"#FFF",
    fontSize:11,
    fontWeight:"700",
    letterSpacing:0.4,
},

title:{
  fontSize:17,
  fontWeight:"700",
  color:Colors.text
},

description:{
  marginTop:5,
  color:Colors.textSecondary
},

completed:{
  textDecorationLine:"line-through",
  opacity:.55
}

});