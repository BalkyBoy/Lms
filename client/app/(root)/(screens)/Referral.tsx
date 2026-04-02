import React from 'react';
import { View, Text,TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { ChevronLeft, Copy, ChevronRight } from 'lucide-react-native';
import { router } from 'expo-router';
// import { View, Text } from "@idimma/rn-widget";

export default function ReferralScreen() {
  const shareOptions = [
    { id: 1, name: 'Message', icon: require("@/assets/images/Mail.png"), color: '#0E897F' },
    { id: 2, name: 'WhatsApp', icon: require('@/assets/images/whatsapp.png'), color: '#25D366' },
    { id: 3, name: 'Facebook', icon: require('@/assets/images/Facebook.png'), color: '#4267B2' },
    { id: 4, name: 'Twitter', icon: require('@/assets/images/Twitter.png'), color: '#1DA1F2' },
    { id: 5, name: 'Telegram', icon: require('@/assets/images/Telegram.png'), color: '#0088cc' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 py-4">
        <TouchableOpacity className="flex-row items-center" onPress={()=> router.push('/profileSettings')}>
          <ChevronLeft size={24} color="#F4813F" />
          <Text className="text-[#F4813F] ml-1">Back</Text>
        </TouchableOpacity>
        <Text className="flex-1 text-center text-xl font-semibold mr-6">Referral</Text>
      </View>

      <View className='py-12 bg-orange-500 items-center' > 
    </View>
    <View className='justify-center items-center'>
      <View className='bg-white px-28 py-1 bottom-20 rounded-2xl shadow-slate-600 border-gray-200 border'>
        <View className=' flex-row py-5'>
        <Image source={require("@/assets/images/Capa 1.png")}
        className=''/>
        <Text className='text-gray-400 font-semibold ml-4 mb-5'>Points Earned:</Text>
        </View>
        <View className='flex-row justify-between mb-4'>
      <Text className='text-3xl font-bold'>30</Text>
      </View>
      </View>
      
    </View>
      {/* Orange Background Section */}
      {/* <View className="bg-[#F4813F] pt-6 pb-24"></View>
        <View className="bg-white rounded-2xl flex-row justify-between items-center">
          <View className="flex-row items-center">
            <Image 
              source={require("@/assets/images/Capa 1.png")}
              className="w-12 h-12"
            />
            <View className="ml-4">
              <Text className="text-gray-600">Points Earned:</Text>
              <Text className="text-4xl font-bold">30</Text>
            </View>
          </View>
          <TouchableOpacity className="flex-row items-center">
            <Text className="text-[#F4813F] mr-1">leem Points</Text>
            <ChevronRight size={20} color="#F4813F" />
          </TouchableOpacity>
        </View>
      */}

      {/* Main Content */}
      <View className="px-4 -mt-24 pt-8">
        <Text className="text-3xl font-bold mb-2">
          Invite your friends and Earn Points
        </Text>
        <Text className="text-gray-600 mb-8">
          Share your promo code with your friends and earn points that can be redeemed to purchase items from the store.
        </Text>

        {/* Invitation Link */}
        <View className="mb-8">
          <Text className="text-gray-600 mb-2">Invitation Link</Text>
          <View className="flex-row items-center border border-gray-200 rounded-lg p-4">
            <Text className="flex-1 text-gray-800">https://skooqs.com/123456ab</Text>
            <TouchableOpacity className="bg-[#F4813F] p-2 rounded-full">
              <Copy size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Share Options */}
        <Text className="text-gray-600 mb-4">or Share to:</Text>
        <View className="flex-row justify-between mb-8">
          {shareOptions.map((option) => (
            <TouchableOpacity 
              key={option.id}
              className="items-center"
            >
              <View 
                className="w-14 h-14 rounded-full items-center justify-center mb-2"
                style={{ backgroundColor: option.color }}
              >
                <Image 
                  source={option.icon}
                  resizeMode='contain'
                  className=""
                />
              </View>
              <Text className="text-gray-600 text-sm">{option.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Invite Button */}
        <TouchableOpacity className="bg-[#F4813F] py-4 rounded-lg">
          <Text className="text-white text-center font-semibold">INVITE FRIENDS</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}