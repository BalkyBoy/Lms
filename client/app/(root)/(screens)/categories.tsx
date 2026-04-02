import { View, Text, TouchableOpacity, SafeAreaView, ImageBackground, TextInput } from 'react-native';
import React from 'react';
import { ChevronLeft} from 'lucide-react-native';
import { router } from 'expo-router';
import Search from '@/components/Search'

const categories = () => {
  const categoriesGrid = [
    { id: '1', title: "Technology", image: require("@/assets/images/Technology.png") },
    { id: '2', title: "Video", image: require("@/assets/images/Video.png") },
    { id: '3', title: "Artificial Intelligence", image: require("@/assets/images/Technology.png") },
    { id: '4', title: 'Entrepreneurship', image: require("@/assets/images/Technology.png") },
    { id: '5', title: 'Entrepreneurship', image: require("@/assets/images/Technology.png") },
    { id: '6', title: 'Entrepreneurship', image: require("@/assets/images/Technology.png") },
    { id: '7', title: 'Entrepreneurship', image: require("@/assets/images/Technology.png") },
    { id: '8', title: 'Entrepreneurship', image: require("@/assets/images/Technology.png") },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      
      {/* Header */}
      <View className="flex-row items-center px-4 py-3">
        <TouchableOpacity className="flex-row items-center" onPress={() => router.push('/(root)/(screens)/profileSettings')}>
          <ChevronLeft size={24} color="#f97316" />
          <Text className="text-orange-500 font-semibold text-base ml-1">Back</Text>
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-bold text-gray-700">Categories</Text>
      </View>

      {/* Search Bar */}
      <View className='px-4 mb-4'>
        <Search/>
      </View>

      {/* Categories Grid */}
      <View className="px-4">
        <View className="flex-row flex-wrap -mx-1">
          {categoriesGrid.map((category) => (
            <TouchableOpacity key={category.id} className="w-1/2 px-1 mb-4">
              <ImageBackground
                source={category.image}
                className="h-[62px] w-full items-center justify-center rounded-lg overflow-hidden"
                imageStyle={{ opacity: 0.7 }}
              >
                <Text className="text-white text-lg font-bold">{category.title}</Text>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>
      </View>

    </SafeAreaView>
  );
}

export default categories;
