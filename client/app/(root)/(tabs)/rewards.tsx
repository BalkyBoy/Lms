import { View, Text, TouchableOpacity,Image, ScrollView } from 'react-native'
import React from 'react'
import { Bell, PlayCircle, PlusCircle, ShoppingCart } from 'lucide-react-native'
import { router } from 'expo-router'
import Search from '@/components/Search'
import { SafeAreaView } from 'react-native-safe-area-context'
const rewards = () => {
  return (
  <SafeAreaView className='flex h-full flex-1 bg-white'>
    <View className=' bg-white flex-row justify-between p-3'>
          <TouchableOpacity onPress={()=> router.push('/(root)/(screens)/profileSettings')}>
            <Image
            source={require('@/assets/images/ProfileImage.png')}
            />
          </TouchableOpacity>
          <View className='flex flex-1 items-center justify-center'>
            <Image
            source={require("@/assets/images/SkooqsLogo.png")}
            />
          </View> 
           <View className="flex-row gap-4 flex items-center">
                <TouchableOpacity>
                  <Bell size={24} color="#000" />
                </TouchableOpacity>
                <TouchableOpacity>
                  <ShoppingCart size={24} color="#000" />
                </TouchableOpacity>
              </View>
    
        </View>
        <View>
        <ScrollView className="bg-white p-4">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <Image source={{ uri: "https://via.placeholder.com/50" }} className="w-12 h-12 rounded-full" />
        <View className="flex-row items-center">
          <Text className="text-yellow-500 font-bold">10,000</Text>
          <Text className="ml-1">🪙</Text>
        </View>
        <TouchableOpacity>
          <Bell color="black" size={28} />
        </TouchableOpacity>
      </View>

      {/* Points Section */}
      <Text className="text-black text-lg font-bold text-center">Current Point:</Text>
      <View className="bg-blue-100 p-4 rounded-lg my-2">
        <Text className="text-black text-3xl font-bold text-center">13,000</Text>
      </View>

      {/* Tabs */}
      <View className="flex-row justify-around mb-4">
        <TouchableOpacity className="bg-orange-500 px-6 py-2 rounded-full">
          <Text className="text-white font-semibold">Games</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text className="text-gray-500 font-semibold">Badges</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <Search/>

      {/* Featured Game */}
      <View className="bg-gray-100 p-4 rounded-lg shadow-sm mb-4">
        <Image source={{ uri: "https://via.placeholder.com/300" }} className="w-full h-40 rounded-lg" />
        <TouchableOpacity className="bg-orange-400 p-2 rounded-lg mt-2">
          <Text className="text-white text-center font-semibold">PLAY NOW</Text>
        </TouchableOpacity>
      </View>

      {/* Continue Playing */}
      <Text className="text-black text-lg font-bold mb-2">Continue Playing</Text>
      <ScrollView horizontal>
        {[1, 2, 3].map((index) => (
          <View key={index} className="w-32 h-40 bg-blue-200 rounded-lg mr-2"></View>
        ))}
      </ScrollView>

      {/* Quizzes */}
      <Text className="text-black text-lg font-bold mt-4 mb-2">Quizzes</Text>
      <View className="grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map((index) => (
          <View key={index} className="flex-row items-center bg-gray-100 p-2 rounded-lg">
            <Image source={{ uri: "https://via.placeholder.com/40" }} className="w-10 h-10 rounded-lg" />
            <Text className="ml-2 text-black flex-1">Kids Science Game</Text>
            <PlayCircle color="orange" size={24} />
          </View>
        ))}
      </View>

      {/* Bottom Navigation */}
      <View className="flex-row justify-between mt-6">
        <TouchableOpacity>
          <Text className="text-gray-500">🏠 Home</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text className="text-gray-500">📖 Courses</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <PlusCircle color="green" size={40} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Text className="text-gray-500">💬 Forum</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-orange-500 p-2 rounded-lg">
          <Text className="text-white font-semibold">🎮 Rewards</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
        </View>
  </SafeAreaView>
  )
}

export default rewards