import { View, Text, ImageBackground, StyleSheet, TextInput, TouchableWithoutFeedback, Keyboard } from 'react-native'
import React from 'react';
import Button from '@/components/Button';
import { router } from 'expo-router';

const profileDetails = () => {
  return (
    <ImageBackground
    source={require("@/assets/images/Onboarding2.png")}
    style={styles.container}
    >
      
       <View style={styles.textContainer}>
        <Text style={styles.headingText}>Profile Details</Text>
        </View>

        <TouchableWithoutFeedback onPress={Keyboard.dismiss}> 

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputText}>First Name</Text>
            <TextInput
            className='mt-[-25]'
            placeholder='Enter First Name'
            placeholderTextColor={"#E0E0E0"}
            keyboardType="default"
            />
            
          </View>
          

        </View>
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} >
        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputText}>Last Name</Text>
            <TextInput
            className='mt-[-25]'
            placeholder='Enter Last Name'
            placeholderTextColor={"#E0E0E0"}
            keyboardType="default"
            />
            
          </View>
          

        </View>
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputText}>Username</Text>
            <TextInput
            className='mt-[-25]'
            placeholder='@ username'
            placeholderTextColor={"#E0E0E0"}
            keyboardType="default"
            />
            
          </View>
          

        </View>
        </TouchableWithoutFeedback>
        
       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
       <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputText}>Email Address</Text>
            <TextInput
            className='mt-[-25]'
            placeholder='Enter Email Address'
            placeholderTextColor={"#E0E0E0"}
            keyboardType="default"
            />
            
          </View>
          

        </View>

       </TouchableWithoutFeedback>
       <View style={styles.button}>
       <Button title='START LEARNING!'action={()=> router.push('/(root)/(screens)/parentalConsent')} />
       </View>
      
        
      

    </ImageBackground>
  )
}

export default profileDetails;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
},
formContainer:{
  marginTop:10,
  alignItems:"center",
},
inputContainer:{
  borderWidth:1,
  height:55,
  width:335,
  borderColor:"#DCDCDC",
  backgroundColor:"#FFFFFF",
  alignItems:"flex-start",
  borderRadius:5,
  padding:5,
  flexDirection:"column",
},
headingText:{
  fontSize:22,
  fontWeight: "700",
  fontFamily:"Livvic-SemiBold",
  color: "#FFFF",
  textAlign: "center"

},
textContainer:{
  justifyContent: "center",
  alignItems: "center",
  marginTop:80,
  marginVertical:40, 

},
inputText:{
  fontSize:14,
  textAlign:"left",
  fontWeight:"400",
  fontFamily:"Livvic-Regular",
  marginBottom:20,

},
textInput:{
  fontFamily:"Livvic-Regular",
  fontWeight:"400",
  marginTop:-10,
},
button:{
top:200,
},

})
 
