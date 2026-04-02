import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
import Button from '@/components/Button';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, ChevronLeft } from 'lucide-react-native';

const ParentalConsent = () => {
  const [isChecked, setIsChecked] = useState(false);
  
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 py-3 space-y-12">
        <TouchableOpacity className="flex-row items-center">
          <ChevronLeft size={24} color="#F69444" />
          <Text className="text-sm text-[#F69444] font-semibold">Back</Text>
        </TouchableOpacity>
        <Text className="text-lg font-bold text-black mt-2 flex-1 text-center">Parental Consent</Text>
      </View>
      
      <ScrollView 
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center', paddingTop: 10 }}
      >
        <Text className="text-[15px] text-gray-600 mb-2 text-center font-Livvic-Medium leading-7">
          A User shall use this Website for lawful purposes only. Accordingly, a User shall not post, send or
          transmit any material which violates or infringes in any way upon the rights of others or perform
          any act that is unlawful, threatening, abusive, defamatory, invasive of privacy or publicity rights,
          vulgar, obscene, profane or otherwise objectionable, which encourages conducts that would constitute a
          criminal offence, give rise to civil liability or otherwise violate any law.
        </Text>
        <Text className="text-[15px]  text-gray-600 mb-2 text-center font-Livvic-Medium leading-7 ">
          A User shall use this Website for lawful purposes only. Accordingly, a User shall not post, send or
          transmit any material which violates or infringes in any way upon the rights of others or perform
          any act that is unlawful, threatening, abusive, defamatory, invasive of privacy or publicity rights,
          vulgar, obscene, profane or otherwise objectionable, which encourages conducts that would constitute a
          criminal offence, give rise to civil liability or otherwise violate any law.
        </Text>

        <TouchableOpacity 
          className="flex-row items-start mx-2 mt-5" 
          onPress={() => setIsChecked(!isChecked)}
          activeOpacity={0.7}
        >
          <View className={`w-6 h-6 rounded-md border-2 border-gray-300 mr-3 flex items-center justify-center ${isChecked ? 'bg-[#F69444] border-orange-500' : ''}`}>
            {isChecked && <Check size={18} color="white" />}
          </View>
          <Text className="flex-1 text-sm leading-5 text-gray-800 font-semibold">
            I am above 18, and I understand these terms and conditions.
          </Text>
        </TouchableOpacity>
      </ScrollView>
      <View className=" bottom-3">
          <Button title="START LEARNING!" action={() => router.push('/(root)/(tabs)/home')} />
        </View>
    </SafeAreaView>
  );
};

export default ParentalConsent;
