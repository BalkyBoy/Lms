import {  Text, Pressable,StyleSheet } from 'react-native'
import React from 'react'


interface ButtonProps {
    title: string;
    action?: () => void;
}

const Button: React.FC<ButtonProps> = ({title, action}:ButtonProps) => {
  return (
   <Pressable onPress={action} style={styles.buttonContainer}>
    <Text className="text-white font-Livvic-Bold text-lg">{title}</Text>
   </Pressable>
  );
}

export default Button;

const styles = StyleSheet.create({
    buttonContainer:{
        width:334,
        height:55,
        backgroundColor:"#F69444",
        borderWidth:1,
        borderRadius:5,
        justifyContent:"center",
        alignItems:"center",
        alignSelf:"center",
        borderColor:"#F69444"

    },
    button:{
        width:334,
        height:55,
        backgroundColor:"#F69444",
        justifyContent:"center",
        alignContent:"center",
    }
})