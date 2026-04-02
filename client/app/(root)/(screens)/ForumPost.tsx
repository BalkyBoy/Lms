import { View, Text, Image, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { ArrowLeft, Heart, Share, Send, Dot, Bookmark, Share2 } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function ForumPost() {
  return (
    <SafeAreaView className="flex-1 bg-white h-full">
      <View className='flex relative w-full bg-transparent h-72 justify-center'>
        <View className=''>
          <Image source={require('@/assets/images/forumpost.png')} className="w-full h-full" resizeMode="cover" />
        </View>
        <TouchableOpacity className='absolute flex flex-row px-3 top-5' onPress={() =>router.push('/(root)/(tabs)/forum')}>
          <ArrowLeft size={24} color="white" />
          <Text className="text-lg font-Livvic-SemiBold text-white">Back</Text>
        </TouchableOpacity>
        
      </View>
      <ScrollView className="flex p-4">
        <View className="flex-row items-center flex ">
          <Image source={require('@/assets/images/janet.png')} className="w-10 h-10 rounded-full" />
          <View className="ml-3 flex-row flex-1">
            <Text className="font-bold text-base">Janet Osbourne</Text>
            <Dot size={20} color="#676767" className="mx-2"/>
            <Text className="text-gray-500 text-sm">27th May</Text>
          </View>
          <TouchableOpacity>
                  <Bookmark size={24} color="#000" />
                </TouchableOpacity>
        </View>
          <View className=' flex'>
        <Text className="text-2xl font-Livvic-Bold mt-4">Why should my child code?</Text>
        <Text className="text-gray-700 mt-2 font-Livvic">
          Let’s talk about our children and why they need to learn to code. The need to code is one of the most 
          important things happening in the 21st century...
        </Text>
        </View>

  
        <View className="flex-row items-center mt-4 gap-3">
          <TouchableOpacity className="flex-row items-center">
            <Heart size={20} color="orange" />
            <Text className="ml-2 text-gray-700 font-Livvic-SemiBold">3.6k</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-row items-center">
            <Share2 size={20} color="#333" />
            <Text className="ml-2 text-gray-700 font-Livvic-SemiBold">3.6k</Text>
          </TouchableOpacity>
        </View>

        <View className='flex flex-row justify-between items-center mt-6'>
        <Text className="font-Livvic-SemiBold text-lg">321 Comments</Text>
        <Text className='font-Livvic-SemiBold text-secondary-100 text-xs'>NEWEST</Text>
        </View>

      
        <View className="mt-4">
          {[
            { name: 'Jane Cooper', avatar:require('@/assets/images/potrait.png') },
            { name: 'Elijah Smith', avatar:require('@/assets/images/potrait.png') },
            { name: 'Sophie Whitehouse', avatar:require('@/assets/images/potrait.png') },
            { name: 'Holly Bolly', avatar:require('@/assets/images/potrait.png')},
          ].map((comment, index) => (
            <View key={index} className="flex-row items-start mb-4">
              <Image source={comment.avatar} className="w-10 h-10 rounded-full" />
              <View className="ml-3 flex-1">
                <Text className="font-Livvic-Bold">{comment.name}</Text>
                <Text className="text-gray-500 text-sm">27 May, 2022 | 11:00 am</Text>
                <Text className="mt-1 text-gray-700">
                  Lorem ipsum dolor sit amet, donec fringilla quam eu faci lisis mollis.
                </Text>
                <View className="flex-row items-center gap-3 mt-1">
                  <TouchableOpacity>
                    <Text className="text-gray-400 text-xs font-Livvic-SemiBold">LIKE</Text>
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Text className="text-gray-400 text-xs font-Livvic-SemiBold">REPLY</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <TouchableOpacity>
                <Heart size={20} color="#333" />
                <Text className="text-gray-600 text-sm text-center">12</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
      <View className="flex-row items-center p-4 border-t border-gray-200">
        <TextInput
          placeholder="Type a message..."
          className="flex-1 h-12 bg-gray-100 px-4 text-base rounded-lg"
        />
        <TouchableOpacity className="ml-3 bg-orange-500 p-3 rounded-lg ">
          <Send size={20} color="white" />
        </TouchableOpacity>
        </View>

      
    </SafeAreaView>
  );
}
