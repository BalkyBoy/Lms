import { View, Text, TouchableOpacity,Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Bell, ShoppingCart } from 'lucide-react-native'
import Search from '@/components/Search'
import images from '@/constants/images'
import { router } from 'expo-router'

const courses = () => {
  const [activeTab, setActiveTab] = useState('ongoing');

  const renderContent = () => {
    switch (activeTab){
      case 'ongoing':
        return(
          <View className='flex flex-1 items-center justify-center flex-col mt-5 relative'>
           <Image
               source={images.Pablo}
               resizeMode='contain'
            className='size-80'
            />
            <View className='absolute top-32 items-center'>
            <Text className='font-Livvic-Bold text-black'>Looks like you are not enrolled in any course.</Text>
            <Text className='font-Livvic text-base mt-1.5'>Enroll in a course to view your progress</Text>
            <TouchableOpacity className='bg-secondary-100 border border-secondary-100 w-full py-5 items-center rounded-lg mt-3'>
              <Text className='font-Livvic-Bold text-white text-xl'>Explore Courses</Text>
            </TouchableOpacity>
              </View>          
              
           
          </View>
        );
        case 'completed':
          return(
            <View className='flex flex-1 items-center flex-col justify-center relative'>
              <Image
               source={images.Pablo}
            resizeMode='contain'
            className='size-80'
            />
            <View className='w-full flex-1 items-center absolute top-32'>
            <Text className='font-Livvic-Bold text-black'>Looks like you are not enrolled in any course.</Text>
            <Text className='font-Livvic text-base mt-1.5'>Enroll in a course to view your progress</Text>
            <TouchableOpacity className='bg-secondary-100 border border-secondary-100 w-full py-5 items-center rounded-lg mt-3' onPress={()=> router.push('/(root)/(tabs)/home')}>
              <Text className='font-Livvic-Bold text-white text-xl'>Explore Courses</Text>
            </TouchableOpacity>
            </View>    
            </View>
          );
          case 'wishlist':
            return(
              <View className='flex flex-1 items-center justify-center flex-col relative'>
              <Image
               source={images.Handy}
            resizeMode='contain'
            />
            <View className='flex-col items-center flex-1 absolute w-full top-32'> 
              <Text className='font-Livvic-Bold'>You have nothing in your Wishlist</Text>
              <TouchableOpacity className='bg-secondary-100 border border-secondary-100 w-full py-5 items-center rounded-lg mt-3'>
              <Text className='font-Livvic-Bold text-white text-xl'>Explore Courses</Text>
            </TouchableOpacity>
            </View>
            </View>
            );
    }
  }
  
  return (
   <SafeAreaView className='px-5 flex-1 h-full bg-white'>
    <View className=' bg-white flex-row justify-between'>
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
                <Search/>

                <View className='flex flex-row justify-around mt-5'>
                  <TouchableOpacity
                  onPress={()=> setActiveTab('ongoing')}
                  className={`py-2 px-4 rounded-lg ${
                    activeTab === 'ongoing' ? 'bg-orange-500': ''
                    }`}
                  >
                    <Text
                    className={`font-Livvic-Bold ${
                      activeTab === 'ongoing' ? 'text-white' : 'text-gray-700'
                      }`}
                    >Ongoing</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                  onPress={()=> setActiveTab('completed')}
                  className={`py-2 px-4 rounded-lg ${
                    activeTab === 'completed' ? 'bg-orange-500': ''
                    }`}
                  >
                    <Text
                    className={`font-Livvic-Bold ${
                      activeTab === 'completed' ? 'text-white' : 'text-gray-700'
                      }`}
                    >Completed</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                  onPress={()=> setActiveTab('wishlist')}
                  className={`py-2 px-4 rounded-lg ${
                    activeTab === 'wishlist' ? 'bg-orange-500': ''
                    }`}
                  >
                    <Text
                    className={`font-Livvic-Bold ${
                      activeTab === 'wishlist' ? 'text-white' : 'text-gray-700'
                      }`}
                    >Wishlist</Text>
                  </TouchableOpacity>
                </View>
                <View className=' h-full flex-1 w-full top-44'>
                    {renderContent()}
                  </View>
              </View>
    </SafeAreaView>
  )
}

export default courses