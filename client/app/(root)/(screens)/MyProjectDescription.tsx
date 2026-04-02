import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { ChevronLeft, Calendar, AlertCircle, Upload } from 'lucide-react-native';
import { router } from 'expo-router';

export default function ProjectSubmission() {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleBrowse = () => {
    // Implement file selection logic
    console.log('Browse files');
  };

  const handleSubmit = () => {
    // Implement project submission logic
    console.log('Submit project');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 py-4">
        <TouchableOpacity className="flex-row items-center" onPress={()=> router.push('/(root)/(screens)/MyCourses')}>
          <ChevronLeft size={24} color="#F4813F" />
          <Text className="text-[#F4813F] ml-1 font-Livvic-Medium">Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4">
        <View className="flex-row items-center mb-4">
          <AlertCircle size={20} color="#EF4444" />
          <Text className="text-red-500 ml-2 font-Livvic-Bold">Not Submitted</Text>
        </View>

        <View className="flex-row items-center mb-6">
          <Calendar size={20} color="#666666" />
          <Text className="text-gray-600 ml-2 font-Livvic-Medium">Due Date: 3 days from now - On 15 June, 2022</Text>
        </View>

        <Text className="text-2xl font-bold mb-2 font-Livvic-Bold">Title: "Hello World"</Text>
        <Text className="text-[#F4813F] mb-6 font-Livvic-Bold">Introduction to Programming for Teens</Text>

        <View className="mb-6">
          <Text className="font-semibold text-base mb-2">PROJECT DESCRIPTION:</Text>
          <Text className="text-gray-600 font-Livvic-SemiBold">
            Write a simple python program that outputs "Hello World" on your terminal.
          </Text>
        </View>

        <View className="mb-6">
          <Text className="font-semibold text-base mb-2 font-Livvic-Bold">WHAT YOU NEED:</Text>
          <View className="space-y-2">
            <Text className="text-gray-600 font-Livvic-SemiBold">1. A Laptop or Desktop computer</Text>
            <Text className="text-gray-600 font-Livvic-SemiBold">2. VS Code Software installed</Text>
            <Text className="text-gray-600 font-Livvic-SemiBold">3. Good internet connection</Text>
          </View>
        </View>

        <View className="mb-6">
          <Text className="font-semibold text-base mb-2 font-Livvic-SemiBold ">SUBMISSION MODE:</Text>
          <Text className="text-gray-600">
            Screenshot of your Python script and a screenshot of successful execution in a terminal.
          </Text>
        </View>

        <View className="mb-8">
          <Text className="text-base mb-2 font-Livvic-SemiBold">SUBMIT PROJECT:</Text>
          <Text className="text-gray-600 mb-4">Upload a .jpg image of your screenshots</Text>
          
          <View className="flex-row items-center border border-gray-300 rounded-lg overflow-hidden">
            <Text className="flex-1 px-4 py-3 text-gray-500 font-Livvic-SemiBold">
              {selectedFile ? selectedFile.name : 'No file selected'}
            </Text>
            <TouchableOpacity 
              onPress={handleBrowse}
              className="bg-[#4CAF50] px-4 py-3"
            >
              <Text className="text-white font-Livvic-SemiBold">BROWSE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View className="px-4 pb-6">
        <TouchableOpacity 
          onPress={handleSubmit}
          className="bg-[#F4813F] py-4 rounded-lg"
        >
          <Text className="text-white text-center font-Livvic-Bold">SUBMIT PROJECT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}