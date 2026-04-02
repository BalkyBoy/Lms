import { View, Text, TouchableOpacity, Switch } from 'react-native'
import React, { useState } from 'react'
import { ChevronLeft } from 'lucide-react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'

const Security = () => {
    const [isRemembered, setIsRemembered] = useState(true);
    const toggleSwitch = () => setIsRemembered(previousState => !previousState);

  return (
   <SafeAreaView className='flex-1 bg-white'>
    <View className='px-4 py-4 flex-row '>
    <TouchableOpacity 
    className='flex-row items-center '
    onPress={() => router.push('/profileSettings')}
    >
        <ChevronLeft size={24} color={"#F69444"}/>
        <Text className='text-[#F4813F] ml-1'>Back</Text>
    </TouchableOpacity>
    <Text className='flex-1 text-center text-lg font-semibold mr-6'>Security&Password</Text>
    </View>
    <View className='px-4 py-4 '>
    <View className='flex-row justify-between items-center'>
        <Text className='font-bold text-base '>Remember Me</Text>
        <Switch
        value={isRemembered}
        onValueChange={toggleSwitch}
        trackColor={{false: "#828282", true: "#40B861"}}
        thumbColor="#FFFFFF"
        className=''
        />
    </View>
    <TouchableOpacity onPress={() => router.push('/passwordChange')}>
        <Text className='font-bold text-base '>Change Password</Text>
    </TouchableOpacity>
    </View>
      
   </SafeAreaView>
  )
}

export default Security