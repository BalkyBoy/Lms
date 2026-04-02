import { View, Text, ImageBackground,StyleSheet, TouchableWithoutFeedback, TouchableOpacity } from 'react-native'
import React from 'react'
import {OtpInput} from 'react-native-otp-entry'
import Button from '@/components/Button';
import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

const otp = () => {
  return (
    <ImageBackground source={require('@/assets/images/Onboarding2.png')} style={styles.container}>
       <TouchableOpacity style={styles.backButton} onPress={()=> router.push('/(root)/(auth)/signUp')}>
          <ChevronLeft size={24} color="#f97316" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Enter OTP</Text>
        <Text style={styles.headerParagraph}>Please type the verification code sent to</Text>
      </View>
      <TouchableWithoutFeedback>
      <OtpInput
      numberOfDigits={6}
      onTextChange={(text)=>console.log(text)}
      focusColor={"#FFFFFF"}
      focusStickBlinkingDuration={400}
      theme={{
        containerStyle: styles.otpContainer,
        pinCodeContainerStyle: styles.otpInputContainer,
        pinCodeTextStyle: styles.pinCodeText,
      }}
      />
      </TouchableWithoutFeedback>
    
      <Button title='NEXT' action={()=> router.push("/(root)/(screens)/profileDetails")}/>
  
     

    </ImageBackground>
  )
}

export default otp;
const styles=StyleSheet.create({
  container:{
    flex: 1,
    padding: 40,
  },
  headerText:{
    fontFamily:"Livvic-Bold",
    fontWeight:"700",
    color:"#FFFFFF",
    fontSize:22,
    textAlign:"center",

  },
  headerParagraph:{
    fontFamily:"Livvic-Regular",
    fontWeight:"400",
    color:"#FFFFFF",
    fontSize:16,
    textAlign:"center",
  },
  headerContainer:{
    top:110,
    alignContent:"center",
    justifyContent:"center",
    alignItems:"center"
  },
  otpContainer:{
    marginVertical:145,
    gap:9,
    justifyContent:"center",
    alignContent:"center",
    alignItems:"center"
  },
  otpInputContainer:{
    width:48,
    height:48,
    borderRadius:5,
    color:"#F69444",
    borderWidth:1,
    backgroundColor:"#FFFFFF"
    
  },
  pinCodeText:{
    fontFamily:"Livvic-Regular",
    fontSize:20,
    fontWeight:"700",
    textAlign:"center",
    color:"#F69444"
  },
  paragraph:{
    marginVertical:100,
  },
  backButton:{
    flexDirection:"row",
    alignItems:"center",
    top:10,
    right:15,
  },
  backText:{
    fontSize:14,
    color:"#F69444",
    marginLeft:4,
    fontFamily:"Livvic-Regular",
    fontWeight:"600",
  },

})