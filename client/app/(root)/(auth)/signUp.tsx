import { View, Text, ImageBackground, TouchableOpacity,TextInput, Image } from 'react-native'
import { useState } from 'react'
import { ChevronLeft } from 'lucide-react-native'
import { router } from 'expo-router'
import AsyncStorage from "@react-native-async-storage/async-storage"
import { SafeAreaView } from 'react-native-safe-area-context'

const SignUp = () => {
  const [secureEntry, setSecureEntry] = useState(true)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = async () => {
    if(!phoneNumber || !password) {
      alert("Please enter phone number and password")
      return
    }
    try {
      const response = await fetch("http://172.20.10.2:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({phoneNumber, password})
      })
      const data = await response.json()

      if(response.ok) {
        if(data.token) {
          await AsyncStorage.setItem("token", data.token)
          alert("Signup Successful!")
          router.push('/(root)/(auth)/otp')
        } else {
          alert("Token not received. Please try again")
        }
      } else {
        alert(data.message || "Signup failed")
      }
    } catch(error) {
      console.error("Error", error)
      alert("An error occurred. Please try again.")
    }
  }

  const fetchProfile = async () => {
    const token = await AsyncStorage.getItem("token")
    const response = await fetch("http://172.20.10.2:5000/api/auth/register", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
    const data = await response.json()
    console.log(data)
  }

  const sendOTP = async () => {
    try {
      const response = await fetch("http://172.20.10.2:5000/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber })
      })
      const data = await response.json()
      alert(data.message)
    } catch (error) {
      alert("Error sending OTP")
    }
  }

  return (
    <ImageBackground 
      source={require('@/assets/images/Onboarding2.png')}
      className="flex-1"
    >
      <SafeAreaView className="mx-5 flex-1">
        <TouchableOpacity 
          className="flex-row items-center mt-2"
          onPress={() => router.back()}
        >
          <ChevronLeft size={24} color="white"/>
          <Text className="text-orange-500 font-Livvic-Bold">Back</Text>
        </TouchableOpacity>

        <View className="justify-center items-center mt-24">
          <Text className="text-white font-Livvic-Bold text-3xl">
            Create New Account
          </Text>

          <View className="border w-full bg-white rounded-lg mt-3 border-[#D1D5DB] px-2">
            <Text className="font-Livvic">Phone number</Text>
            <TextInput
              placeholder="Enter your Phone Number"
              placeholderTextColor="#E0E0E0"
              keyboardType="number-pad"
              className="justify-center py-3"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>

          <View className="border w-full bg-white rounded-lg mt-3 border-[#D1D5DB] px-2">
            <Text className="font-Livvic">Password</Text>
            <TextInput
              secureTextEntry={secureEntry}
              className="justify-center py-3"
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <View className="flex-row items-center mt-5 mx-5">
            <View className="border flex-1 bg-white border-white" />
            <Text className="text-white font-Livvic-Bold mx-2">OR</Text>
            <View className="border flex-1 bg-white border-white" />
          </View>

          <TouchableOpacity className="border w-full bg-white py-5 rounded-lg border-[#D1D5DB] mt-3 shadow-md shadow-[#71717A]">
            <View className="flex-row justify-center items-center">
              <Image
                resizeMode="contain"
                source={require('@/assets/images/google.png')}
                className="w-5 h-5"
              />
              <Text className="font-Livvic-Bold ml-2">CONTINUE WITH GOOGLE</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="border w-full bg-white py-5 rounded-lg border-[#D1D5DB] mt-3 shadow-md shadow-[#71717A]">
            <View className="flex-row justify-center items-center">
              <Image
                resizeMode="contain"
                source={require('@/assets/images/facebooklogo.png')}
                className="w-5 h-5"
              />
              <Text className="font-Livvic-Bold ml-2">CONTINUE WITH FACEBOOK</Text>
            </View>
          </TouchableOpacity>

          <View className="flex-row mt-10">
            <Text className="text-white font-['Livvic']">
              By Registering you agree to Skooqs
              <Text className="font-['Livvic-Bold'] underline"> Terms</Text>
              <Text> and</Text>
              <Text className="font-['Livvic-Bold'] underline"> Privacy Policy</Text>
            </Text>
          </View>

          <TouchableOpacity 
            className="w-full border bg-secondary-100 py-5 border-secondary-100 rounded-lg mt-20"
            onPress={()=> router.push('/(root)/(auth)/otp')}
          >
            <Text className="text-white text-center font-Livvic-Bold">
              NEXT
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}

export default SignUp