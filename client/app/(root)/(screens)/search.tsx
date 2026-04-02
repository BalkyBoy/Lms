import React from 'react'
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
} from 'react-native'
import { ChevronLeft, Search, X } from 'lucide-react-native'
import { router } from "expo-router"

export default function SearchScreen() {
  const recentSearches = [
    { id: '1', text: 'Graphic Design', color: 'bg-[#F694443D]' },
    { id: '2', text: 'Coding', color: 'bg-[#40B8613D]' },
    { id: '3', text: 'Web Design', color: 'bg-[#2278D43D]' },
    { id: '4', text: 'Video', color: 'bg-[#40B8613D]' },
  ]

  const categories = [
    { id: '1', title: 'Technology', Image: require("@/assets/images/Technology.png") },
    { id: '2', title: 'Video Editing', Image: require("@/assets/images/Video.png") },
    { id: '3', title: 'Artificial Intelligence', Image: require("@/assets/images/UI Design.png") },
    { id: '4', title: 'Entrepreneurship', Image: require("@/assets/images/Technology.png") },
    { id: '5', title: 'Video Editing', Image: require("@/assets/images/Technology.png") },
    { id: '6', title: 'Artificial Intelligence', Image: require("@/assets/images/Technology.png") },
  ]

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 py-3">
        <TouchableOpacity 
          className="flex-row items-center"
          onPress={() => router.push('/home')}
        >
          <ChevronLeft size={24} color="#f97316" />
          <Text className="text-[#f97316] text-base ml-1">Back</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row px-4 mb-5">
        <TextInput
          className="flex-1 h-[50px] bg-white px-4 text-base shadow-sm rounded-l-lg"
          placeholder="The"
          placeholderTextColor="#666"
        />
        <TouchableOpacity className="w-[51px] h-[50px] bg-[#f97316] justify-center items-center rounded-r-lg" onPress={()=> router.push('/(root)/(screens)/searchResults')}>
          <Search size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4">
        <View className="mb-6">
          <Text className="text-lg font-bold mb-3 text-[#1f2937]">
            Recently Searched
          </Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            className="-mx-1"
          >
            {recentSearches.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                className={`flex-row items-center px-4 py-2 rounded-full mx-1 shadow-sm ${item.color}`}
              >
                <Text className="text-[#4b5563] text-sm">{item.text}</Text>
                <X size={12} color="black" className="ml-1.5" />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-bold mb-3 text-[#1f2937]">
            Browse Categories
          </Text>
          <View className="flex-row flex-wrap -mx-1">
            {categories.map((category) => (
              <TouchableOpacity 
                key={category.id} 
                className="w-1/2 px-[5px] mb-4"
              >
                <ImageBackground
                  source={category.Image}
                  className="h-[63px] w-[180px] justify-center items-center rounded-xl opacity-70"
                >
                  <Text className="text-white text-base font-bold text-center px-3">
                    {category.title}
                  </Text>
                </ImageBackground>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}