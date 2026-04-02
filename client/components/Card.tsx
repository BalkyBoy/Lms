import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import images from '@/constants/images';
import { Heart } from 'lucide-react-native';
import icons from '@/constants/icons';
import { router, useRouter } from 'expo-router';

interface Props {
  onPress?: () => void;
}

export default function Card({ onPress }: Props) {
  
  return (
    <View  className='flex flex-col items-start w-64 py-4 bg-white px-3 rounded-xl'>
      <TouchableOpacity onPress={()=> router.push('/(root)/(screens)/courseDetails')} 
        className='w-full'
        >
      <Image source={images.laptop} className='w-full h-48 rounded-2xl' />
      </TouchableOpacity>
      <View className='flex flex-col items-start relative w-full'>
        <View className='flex flex-row justify-between w-full items-center relative mt-2'>
          <Text className='font-Livvic-Bold text-gray-400'>UI Design for Teens</Text>
          <Heart size={20} color={"#676767"} />
        </View>
        <Text className='font-Livvic-Bold text-lg'>NGN 2000</Text>
        <Text className='font-Livvic-Bold text-secondary-100'>DESIGN</Text>
        <View className='flex flex-row w-full items-center relative justify-between'>
          <View className='flex-row flex items-center'>
            <Text className='font-Livvic-SemiBold'>5.0</Text>
            <Image source={icons.Star} resizeMode='contain' />
            <Image source={icons.Star} resizeMode='contain' />
            <Image source={icons.Star} resizeMode='contain' />
            <Image source={icons.Star} resizeMode='contain' />
          </View>
          <Text className='font-Livvic-SemiBold text-secondary-100'>(100 Reviews)</Text>
        </View>
      </View>
    </View>
  )
}

export const LatestCard = () => {
  const router = useRouter();

  return (
    < View
      className='flex-1 w-full px-2 py-4 rounded-lg bg-white relative' 
    >
      <TouchableOpacity
            onPress={() => router.push('/(root)/(screens)/courseDetails')}
      >
      <Image source={images.laptop} className='w-full h-40 rounded-2xl' />
      </TouchableOpacity>
      <View className='flex flex-col items-start relative w-full'>
        <View className='flex flex-row justify-between w-full items-center relative mt-2'>
          <Text className='font-Livvic-Bold text-gray-400'>UI Design for Teens</Text>
          <Heart size={15} color={"#676767"} />
        </View>
        <Text className='font-Livvic-Bold text-lg'>NGN 2000</Text>
        <Text className='font-Livvic-Bold text-secondary-100'>DESIGN</Text>
        <View className='flex flex-row w-full items-center relative justify-between'>
          <View className='flex-row flex items-center'>
            <Text className='font-Livvic-Bold'>5.0</Text>
            <Image source={icons.Star} resizeMode='contain' />
            <Image source={icons.Star} resizeMode='contain' />
            <Image source={icons.Star} resizeMode='contain' />
            <Image source={icons.Star} resizeMode='contain' />
          </View>
          <Text className='font-Livvic-SemiBold text-secondary-100'>(100 Reviews)</Text>
        </View>
      </View>
    </View>
  )
}

export const ShopCard = () => {
  const router = useRouter();

  return (
    <TouchableOpacity 
      className='flex-1 w-64 py-4 px-2 rounded-lg bg-white relative mt-4 flex-col'
    //   onPress={() => router.push('')}
    >
      <Image source={require('@/assets/images/Shop2.png')} className='w-full h-64 rounded-2xl' />
      <View className='flex flex-col items-start relative w-full'>
        <View className='flex flex-row justify-between w-full items-center relative mt-2'>
          <Text className='font-Livvic-Bold text-gray-400'>Authentic Skooqs</Text>
          <Heart size={20} color={"#676767"} />
        </View>
        <Text className='font-Livvic-Bold text-sm'>T-Shirt</Text>
        <Text className='font-Livvic-Bold text-lg'>NGN 3500</Text>
      </View>
    </TouchableOpacity>
  )
}
