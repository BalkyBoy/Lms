import { View, Text,TouchableOpacity, Image, ScrollView, SafeAreaView } from 'react-native';
import {ChevronLeft} from "lucide-react-native"
import React, { useState } from 'react'
import { router } from 'expo-router';


const courses = [
  {
    id:1,
    title:'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lesson: '3/7',
    progress:30,
  },
  {
    id:2,
    title:'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lesson: '3/7',
    progress:30,
  },
  {
    id:3,
    title:'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lesson: '3/7',
    progress:30,
  },
  {
    id:4,
    title:'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lesson: '3/7',
    progress:30,
  },
  {
    id:5,
    title:'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lesson: '3/7',
    progress:30,
  },
];
const completedCourses = [
  {
    id: 1,
    title: 'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lessons: 10,
    rating: 5.0,
    progress: 100,
  },
  {
    id: 2,
    title: 'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lessons: 10,
    rating: 5.0,
    progress: 100,
  },
  {
    id: 3,
    title: 'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lessons: 10,
    rating: 5.0,
    progress: 100,
  },
  {
    id: 4,
    title: 'Introduction to UI Design',
    image: require('@/assets/images/UI Design.png'),
    lessons: 10,
    rating: 5.0,
    progress: 100,
  },
];
const MyCourses = () => {
  const ProgressCircle: React.FC<{percentage: number}> = ({ percentage }) => (
    <View className="w-20 h-20 relative">
      <View className="w-full h-full rounded-full border-4 border-[#F4813F]" />
      <View 
        className="absolute top-0 left-0 w-full h-full rounded-full border-10 border-[#F4813F]"
        style={{
          transform: [{ rotate: `${percentage * 3.6}deg` }],
          borderTopColor: 'transparent',
          borderRightColor: 'transparent',
          opacity: percentage > 50 ? 1 : 0,
        }}
      />
      <View className="absolute inset-0 items-center justify-center">
        <Text className="text-xs text-[#F4813F] font-Livvic-SemiBold">{percentage}%</Text>
        <Text className="text-[10px] text-[#F4813F] font-Livvic-SemiBold">Complete</Text>
      </View>
    </View>
  );
  const [activeTab, setActiveTab] =  useState('ongoing');
  const renderTabContent = () => {
    switch (activeTab) {
      case 'ongoing':
        return(
        <ScrollView>
          {courses.map((course)=>(
              <View className='flex-1'>
              <View 
              key={course.id}
              className='flex-row bg-white p-4 mb-4 rounded-lg'>
                <Image
                source={course.image}
                className='w-20 h-20 rounded-lg'
                />
                <View className='flex-1 ml-4'>
                  <Text className='font-semibold text-base mb-2'>{course.title}</Text>
                  <View className='flex-row items-center mb-2'>
                    <View className='flex-1 h-2 bg-gray-200 rounded-full'>
                      <View
                      className='h-2 bg-green-500 rounded-full'
                      style={{width: `${course.progress}%`}}
                      >

                      </View>
                    </View>
                  </View>
                  <View>
                    <Text className='text-sm text-gray-600 font-Livvic-SemiBold'>Lesson{course.lesson}</Text>
                    <Text className='text-sm text-gray-600 font-Livvic-SemiBold'>{course.progress}% Complete</Text>
                  </View>
                  <View className='flex-row mt-2'>
                    <TouchableOpacity className='bg-[#F69444] py-2 px-4 rounded-md'>
                      <Text className='text-white text-xs font-Livvic-Medium'>CONTINUE LEARNING</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className='ml-2'>
                      <Text className='text-[#F4813F] text-xs font-Livvic-Medium mt-2'>REMOVE</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
  
            </View>
          ))}
        </ScrollView>
        );
        case 'completed':
          return(
            <ScrollView>
              {completedCourses .map((course)=>(
                <View className="flex-row bg-white p-4 mb-4 rounded-lg">
                <Image 
                  source={course.image} 
                  className="w-20 h-20 rounded-lg"
                />
                <View className="flex-1 mx-3">
                  <Text className="font-Livvic-SemiBold text-base mb-2">{course.title}</Text>
                  <View className="flex-row items-center mb-2">
                    <View className="flex-row items-center">
                      <Text className="text-gray-600 text-sm font-Livvic-Bold">📚 {course.lessons} Lessons</Text>
                      <Text className="text-gray-600 text-sm ml-4 font-Livvic">⭐ {course.rating.toFixed(1)}</Text>
                    </View>
                  </View>
                  <TouchableOpacity className="bg-[#F4813F] py-2 px-4 rounded-md self-start">
                    <Text className="text-white text-xs font-Livvic-Bold">DOWNLOAD CERTIFICATE</Text>
                  </TouchableOpacity>
                </View>
                <ProgressCircle percentage={course.progress}/>
              </View>
              ))}
            </ScrollView>
          );
    }
      
  }
   
  return (
    <SafeAreaView className='flex-1 bg-gray-50'>
      <View className='flex-row items-center px-4 py-4'>
        <TouchableOpacity className='flex-row items-center' onPress={() => router.push('/(root)/(screens)/profileSettings')}>
          <ChevronLeft size={24} color="#F4813F"/>
          <Text className='text-[#F4813F] ml-1 font-Livvic-Medium'>Back</Text>
        </TouchableOpacity>
        <Text className='flex-1 text-center text-lg font-Livvic-SemiBold mr-6'>My Courses</Text>
      </View>
      <View className='flex-row px-4 mt-2'>
        <TouchableOpacity
        className={`flex-1 py-3 ${activeTab === 'ongoing' ?'bg-[#F4813F] rounded-lg' :''}`}
        onPress={() => setActiveTab('ongoing')}
        >
          
          <Text
          className={`text-center font-Livvic-Bold ${activeTab === 'ongoing' ? 'text-white': 'text-gray-600' }`}
          >
            Ongoing Courses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
        className={`flex-1 py-3 ${activeTab === 'completed' ?'bg-[#F4813F] rounded-lg' :''}`}
        onPress={() => setActiveTab('completed')}
        >
          <Text
          className={`text-center font-Livvic-Bold ${activeTab === 'completed' ? 'text-white': 'text-gray-600' }`}
          >
            Completed Courses
          </Text>
        </TouchableOpacity>
      </View>
      <View className='flex-1 p-4'>{renderTabContent()}</View>
    </SafeAreaView>
  )
}

export default MyCourses