import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Image, ImageBackground } from 'react-native';
import { ChevronLeft, ChevronRight, Edit2 } from 'lucide-react-native';
import { router } from 'expo-router';
import Button from '@/components/Button';

const ProfileSettings = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View className="flex-row items-center justify-between px-2">
          <TouchableOpacity
            className="flex-row items-center"
            onPress={() => router.push("/(root)/(tabs)/home")}
          >
            <ChevronLeft size={24} color="#f97316" />
            <Text className="text-[#F69444] font-Livvic-SemiBold text-sm">Back</Text>
          </TouchableOpacity>
          <Text className="flex-1 text-center text-lg font-Livvic-Bold text-[#434343]">
            Profile Settings
          </Text>
        </View>

        <ImageBackground 
        source={require('@/assets/images/Profile pattern.png')}
        className="items-center mt-2">
          <Image
            source={require('@/assets/images/ProfileImage.png')}
            className="w-[120px] h-[120px] rounded-full mt-40"
            resizeMode="cover"
          />  
          <Text className="text-black text-2xl font-Livvic-Bold mt-2">Popoola Emeka</Text>
          <Text className="text-black text-sm font-Livvic-SemiBold">@popoolaemeka</Text>
          <TouchableOpacity
            className="flex-row items-center space-x-1 mt-2"
            onPress={() => router.push('/(root)/(screens)/EditProfile')}
          >
            <Text className="text-[#F69444] font-Livvic-SemiBold text-sm">Edit Profile</Text>
            <Edit2 size={16} color="#F69444" />
          </TouchableOpacity>
        </ImageBackground>

        <Text className="text-gray-500 text-xs font-normal mt-10 mb-2">MY LEARNING</Text>
        <View className="flex flex-col gap-2">
          {[
            { label: 'My Courses', route: '/(screens)/MyCourses' },
            { label: 'My Projects', route: '/(screens)/MyProject' },
            { label: 'My Membership',route:'/(screens)/Membership' },
            { label: 'My Order', route: '/(screens)/MyOrder' },
          ].map((tab, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center justify-between w-full h-16 bg-white border border-gray-300 rounded-lg px-4"
              onPress={tab.route ? () => router.push(tab.route) : undefined}
            >
              <Text className="text-black font-Livvic-Bold text-base">{tab.label}</Text>
              <ChevronRight size={24} color="#F69444" />
            </TouchableOpacity>
          ))}
        </View>

        <Text className="text-gray-500 text-xs font-normal mt-6 mb-2">EARN AND LEARN</Text>
        <View className="space-y-3 gap-2">
          {[{label:'Skooqs Shop',route:'/(screens)/Shop',}, {label:'Reward Center',route:""}, {label:'Referral', route:"/(screens)/Referral"}].map((tab, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center justify-between w-full h-16 bg-white border border-gray-300 rounded-lg px-4"
              onPress={tab.route ? () => router.push(tab.route) : undefined}
            >
              <Text className="text-black font-Livvic-Bold text-base">{tab.label}</Text>
              <ChevronRight size={24} color="#F69444" />
            </TouchableOpacity>
          ))}
        </View>

        <Text className="text-gray-500 text-xs font-normal mt-6 mb-2">ACCOUNT SETTINGS</Text>
        <View className="space-y-3 gap-2">
          {[
            {label:'Security & Password', route: '/(screens)/Security'},
            {label:'Notifications Settings',route: '/(screens)/Notifications',},
            {label:'Payment Settings', route:''},
            {label:'Help & Support', route:'/(screens)/Help'},
            {label:'Share App with Friends',route:''}
          ].map((tab, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center justify-between w-full h-16 bg-white border border-gray-300 rounded-lg px-4"
              onPress={tab.route ? () => router.push(tab.route) : undefined}
            >
              <Text className="text-black font-Livvic-Bold text-base">{tab.label}</Text>
              <ChevronRight size={24} color="#F69444" />
            </TouchableOpacity>
          ))}
        </View>

        <View className="mt-5">
          <TouchableOpacity className='bg-secondary-100 border border-secondary-100 w-full py-5 items-center rounded-lg'
          onPress={()=> router.push('/(root)/(auth)/login')}
          >
                       <Text className='font-Livvic-Bold text-white text-xl'>LOG OUT</Text>
                     </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileSettings;
