import { View, Text, SafeAreaView, TouchableOpacity, Switch } from 'react-native'
import React, { useState } from 'react'
import { router } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'

const Notifications = () => {
  const [isRemembered, setIsRemembered] = useState(true);
  const [settings, setSettings] = useState({
    generalNotification: true,
    sound: true,
    promoAndDiscounts: false,
    newServiceAvailable: false,
    gameUpdates: false,
    newCourseAlert: true,
  });

  const toggleSwitch = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  return (
    <SafeAreaView className='flex-1 bg-white '>
      <View className='flex-row px-4 py-4 '>
        <TouchableOpacity
        className='flex-row items-center'
        onPress={() => router.push('/(root)/(screens)/profileSettings')}
        >
          <ChevronLeft size={24} color={"#F69444"}/>
          <Text className='text-[#F4813F] ml-1 font-Livvic-Medium'>Back</Text>

        </TouchableOpacity>
        <Text className='flex-1 text-center text-lg font-Livvic-Bold mr-6'>Notifications</Text>
       
    </View>
    <View className='flex-row justify-between items-center px-4 py-4 '>
          <Text className='font-Livvic-Bold text-lg'>General notification</Text>
          <Switch
        value={settings.generalNotification}
        onValueChange={() => toggleSwitch('generalNotification')}
        trackColor={{false: "#828282", true: "#40B861"}}
        thumbColor="#FFFFFF"
        className=''
        />
        </View>
        <View className='flex-row justify-between items-center px-4 py-4 '>
          <Text className='font-Livvic-Bold text-lg'>Sound</Text>
          <Switch
        value={settings.sound}
        onValueChange={() => toggleSwitch('sound')}
        trackColor={{false: "#828282", true: "#40B861"}}
        thumbColor="#FFFFFF"
        className=''
        />
        </View>
        <View className='flex-row justify-between items-center px-4 py-4 '>
          <Text className='font-Livvic-Bold text-lg'>Promo&Discounts</Text>
          <Switch
        value={settings.promoAndDiscounts}
        onValueChange={() => toggleSwitch('promoAndDiscounts')}
        trackColor={{false: "#828282", true: "#40B861"}}
        thumbColor="#FFFFFF"
        className=''
        />
        </View>
        <View className='flex-row justify-between items-center px-4 py-4 '>
          <Text className='font-Livvic-Bold text-lg'>New Service Available</Text>
          <Switch
        value={settings.newServiceAvailable}
        onValueChange={() => toggleSwitch('newServiceAvailable')}
        trackColor={{false: "#828282", true: "#40B861"}}
        thumbColor="#FFFFFF"
        className=''
        />
        </View>
        <View className='flex-row justify-between items-center px-4 py-4 '>
          <Text className='font-Livvic-Bold text-lg'>Game updates </Text>
          <Switch
        value={settings.gameUpdates}
        onValueChange={() => toggleSwitch('gameUpdates')}
        trackColor={{false: "#828282", true: "#40B861"}}
        thumbColor="#FFFFFF"
        className=''
        />
        </View>
        <View className='flex-row justify-between items-center px-4 py-4 '>
          <Text className='font-Livvic-Bold text-lg'>New course alert </Text>
          <Switch
        value={settings.newCourseAlert}
        onValueChange={()=> toggleSwitch('newCourseAlert')}
        trackColor={{false: "#828282", true: "#40B861"}}
        thumbColor="#FFFFFF"
        className=''
        />
        </View>
    </SafeAreaView>
    
  )
}

export default Notifications