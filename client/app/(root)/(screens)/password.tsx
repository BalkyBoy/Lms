import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, SafeAreaView, Pressable, Modal } from 'react-native';
import { ChevronLeft, Delete } from 'lucide-react-native';

export default function ChangePassword() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [activeInput, setActiveInput] = useState(0);
  const inputRefs = useRef([]);

  const handleNumberPress = (number: string) => {
    if (activeInput < 6) {
      const newOtp = [...otp];
      newOtp[activeInput] = number;
      setOtp(newOtp);
      if (activeInput < 5) {
        setActiveInput(activeInput + 1);
      }
    }
  };

  const handleDelete = () => {
    if (activeInput >= 0) {
      const newOtp = [...otp];
      newOtp[activeInput] = '';
      setOtp(newOtp);
      if (activeInput > 0) {
        setActiveInput(activeInput - 1);
      }
    }
  };

  const renderNumpad = () => {
    const numbers = [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['', '0', 'delete']
    ];

    return numbers.map((row, rowIndex) => (
      <View key={rowIndex} className="flex-row justify-around w-full mb-6">
        {row.map((num, index) => {
          if (num === '') return <View key={index} className="w-20 h-12" />;
          if (num === 'delete') {
            return (
              <TouchableOpacity
                key={index}
                onPress={handleDelete}
                className="w-20 h-12 items-center justify-center"
              >
                <Delete size={24} color="#000" />
              </TouchableOpacity>
            );
          }
          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleNumberPress(num)}
              className="w-20 h-12 items-center justify-center"
            >
              <Text className="text-2xl">{num}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-4">
        <TouchableOpacity className="flex-row items-center">
          <ChevronLeft size={24} color="#F4813F" />
          <Text className="text-[#F4813F] ml-1">Back</Text>
        </TouchableOpacity>
        <Text className="text-center text-xl font-semibold mt-2">Change Password</Text>
      </View>

      <View className="flex-1 px-4">
        <TextInput 
          placeholder="Enter New Password"
          className="w-full border border-gray-200 rounded-lg px-4 py-3 mb-4"
          secureTextEntry
        />
        <TextInput 
          placeholder="Confirm New Password"
          className="w-full border border-gray-200 rounded-lg px-4 py-3"
          secureTextEntry
        />
      </View>


      <Modal>
      <View className="absolute inset-0 bg-black/50">
        <View className="absolute bottom-0 w-full bg-white rounded-t-3xl pt-6">
          <View className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
          
          <Text className="text-3xl font-semibold text-center mb-4">Enter OTP</Text>
          <Text className="text-center text-gray-600 mb-8">
            Please type the verification code{'\n'}
            sent to (+234) *****4356
          </Text>

        
          <View className="flex-row justify-center space-x-2 px-6 mb-8">
            {otp.map((digit, index) => (
              <View 
                key={index}
                className={`w-12 h-12 border-2 ${
                  index === activeInput 
                    ? 'border-[#F4813F]' 
                    : digit 
                      ? 'border-gray-300' 
                      : 'border-gray-200'
                } rounded-lg items-center justify-center`}
              >
                <Text className="text-2xl">{digit}</Text>
              </View>
            ))}
          </View>

          {/* Numpad */}
          <View className="px-6">
            {renderNumpad()}
          </View>

          {/* Verify Button */}
          <TouchableOpacity className="bg-[#F4813F] mx-6 py-4 rounded-lg mb-8">
            <Text className="text-white text-center font-semibold">VERIFY</Text>
          </TouchableOpacity>
        </View>
      </View>
      </Modal>
      
    </SafeAreaView>
  );
}