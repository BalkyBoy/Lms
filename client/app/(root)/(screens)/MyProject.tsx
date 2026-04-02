import { View, Text, ScrollView, TouchableOpacity  } from 'react-native'
import React, { useState } from 'react'

import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { router } from 'expo-router';


const projects = [
    {
      id: 1,
      name: '"Hello World"',
      course: 'Introduction to Programming for Teens',
      dueDate: 'Wed, 15 June, 2022',
      status: 'Not Submitted'
    },
    {
      id: 2,
      name: 'Counting Words',
      course: 'Introduction to Programming for Teens',
      dueDate: 'Wed, 15 June, 2022',
      status: 'Submitted'
    },
    {
      id: 3,
      name: 'Simple CLI Calculator',
      course: 'Introduction to Programming for Teens',
      dueDate: 'Wed, 15 June, 2022',
      status: 'Not Submitted'
    },
    {
      id: 4,
      name: 'Counting Words',
      course: 'Introduction to Programming for Teens',
      dueDate: 'Wed, 15 June, 2022',
      status: 'Submitted'
    }
  ];
const MyProject = () => {
    const [activeTab, setActiveTab] =  useState('ongoing');
    const renderTabContent = () => {
        switch (activeTab) {
            case'ongoing' :
            return(
                <ScrollView className='flex-1 bg-gray-50'>
                    {projects.map((project)=>(
                    <View className='flex-1'>
                        <TouchableOpacity
                        key={project.id}
                        onPress={() => router.push('/(root)/(screens)/MyProjectDescription')}
                        >
                            <Text className='text-lg font-Livvic-Bold mb-1 mt-10'>"{project.name}"</Text>
                            <Text className='text-[#F69444] mb-1 font-Livvic-Bold'>{project.course}</Text>
                            <View className='flex-row justify-between items-center'>
                                <Text className='text-gray-500 font-Livvic-SemiBold'>Due Date: {project.dueDate}</Text>
                                <Text className={
                                    project.status === 'Submitted'
                                    ? "text-green-600 font-Livvic-Bold"
                                    : "text-red-500 font-Livvic-Bold"
                                }>
                                    {project.status}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>    
                    ))
                }
                    
                </ScrollView>
            )
        }
    }
  return (
   <SafeAreaView className='flex-1 bg-gray-50'>
    <View className='flex-row items-center px-4 py-4'>
        <TouchableOpacity className='flex-row items-center' onPress={()=> router.push('/(root)/(screens)/profileSettings')}>
            <ChevronLeft size={24} color={"#F69444"}/>
            <Text className='text-[#F69444]  font-Livvic-Medium'>Back</Text>
        </TouchableOpacity>
        <Text className='flex-1 text-center text-lg font-Livvic-Bold'>My Projects</Text>
    </View>
    <View className='flex-row px-4 mb-6'>
        <TouchableOpacity
        className={`flex-1 py-3 ${activeTab === 'ongoing' ? 'bg-[#F69444] rounded-full ' :''}`}
        onPress={() => setActiveTab('ongoing')}
        >
            <Text
            className={`text-center font-Livvic-Bold ${activeTab === 'ongoing' ? 'text-white' : ""}`}
            >
                Ongoing project
            </Text>
        </TouchableOpacity>
        <TouchableOpacity
        className={`flex-1 py-3 ${activeTab === 'completed' ? 'bg-[#F69444] rounded-full ' :''}`}
        onPress={() => setActiveTab('completed')}
        >
            <Text
            className={`text-center font-Livvic-Bold ${activeTab === 'completed' ? 'text-white' : ""}`}
            >
                Completed Project
            </Text>
        </TouchableOpacity>
    </View>
    <View className='flex-1 p-4'>{renderTabContent()}</View>
   </SafeAreaView>
  )
}

export default MyProject