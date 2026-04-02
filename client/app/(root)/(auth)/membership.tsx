import { View, Text,Image, TouchableOpacity, ImageBackground } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import images from '@/constants/images';
import { ChevronLeft } from 'lucide-react-native';
import { router } from 'expo-router';

const Membership = () => {
  return (
    <SafeAreaView className='flex-1 h-full bg-white'>
      <ImageBackground source={images.Header} resizeMode='cover' className='w-full h-[138px]'>
      <View className='flex  mt-2'>
      <View className='flex flex-row items-center'>
      <ChevronLeft size={24} color={"white"}/>
        <TouchableOpacity onPress={() => router.push('/(root)/(screens)/profileSettings')}>
          <Text className="text-white  font-Livvic-SemiBold text-sm">Back</Text>
        </TouchableOpacity>
        </View>
      </View>
      <View className='flex justify-center items-center flex-1'>
          <Text className='text-white text-[18px] font-Livvic-Bold'>Select your preferred plan</Text>
        </View>
      </ImageBackground>
      <View className='p-5'>
        <View className='bg-secondary-100 p-4 rounded-lg mb-3'>
          <Text className='font-Livvic-Medium text-white text-sm'>SILVER</Text>
          <View className='flex flex-row mt-3 justify-between'>
          <Text className='font-Livvic-Bold text-white text-4xl'>N 2,500</Text>
          <Image source={images.Vector} resizeMode='contain'/>
          </View>
        </View>
        <View className='bg-white p-3 rounded-lg z-30 shadow-lg gap-2'>
        <View className='border rounded-lg p-4 flex-row justify-between border-secondary-100'>
          <View className='flex-row'>
          <Text className='font-Livvic-Bold text-black text-[25px]'>N 2,500</Text>
          <Text className='text-[10px] text-[#676767] font-Livvic-SemiBold'>PER MONTH</Text>
          </View>
          <TouchableOpacity className='p-3 bg-secondary-100 rounded-lg' onPress={()=> router.push('/(root)/(auth)/payment')}>
            <Text className='text-white font-Livvic-SemiBold text-[10px]'>PAY NOW</Text>
          </TouchableOpacity>
        </View>
        <View className='border rounded-lg p-4 flex-row justify-between border-secondary-100'>
          <View className='flex-row'>
          <Text className='font-Livvic-Bold text-black text-[25px]'>N 2,500</Text>
          <Text className='text-[10px] text-[#676767] font-Livvic-SemiBold'>PER MONTH</Text>
          </View>
          <TouchableOpacity className='p-3 bg-secondary-100 rounded-lg'>
            <Text className='text-white font-Livvic-SemiBold text-[10px]' onPress={()=> router.push('/(root)/(auth)/payment')}>PAY NOW</Text>
          </TouchableOpacity>
        </View>
        <View className='border rounded-lg p-4 flex-row justify-between border-secondary-100'>
          <View className='flex-row'>
          <Text className='font-Livvic-Bold text-black text-[25px]'>N 2,500</Text>
          <Text className='text-[10px] text-[#676767] font-Livvic-SemiBold'>PER MONTH</Text>
          </View>
          <TouchableOpacity className='p-3 bg-secondary-100 rounded-lg' onPress={()=> router.push('/(root)/(auth)/payment')}>
            <Text className='text-white font-Livvic-SemiBold text-[10px]'>PAY NOW</Text>
          </TouchableOpacity>
        </View>
        <View className='border rounded-lg p-4 flex-row justify-between border-secondary-100'>
          <View className='flex-row'>
          <Text className='font-Livvic-Bold text-black text-[25px]'>N 2,500</Text>
          <Text className='text-[10px] text-[#676767] font-Livvic-SemiBold' >PER MONTH</Text>
          </View>
          <TouchableOpacity className='p-3 bg-secondary-100 rounded-lg'>
            <Text className='text-white font-Livvic-SemiBold text-[10px]' onPress={()=> router.push('/(root)/(auth)/payment')}>PAY NOW</Text>
          </TouchableOpacity>
        </View>
        </View>
        <TouchableOpacity className='bg-primary-100 p-4 rounded-lg mb-3 mt-10'>
          <Text className='font-Livvic-Medium text-white text-sm'>GOLD</Text>
          <View className='flex flex-row mt-3 justify-between'>
          <Text className='font-Livvic-Bold text-white text-4xl'>N 21,000</Text>
          <Image source={images.Vector} resizeMode='contain'/>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default Membership