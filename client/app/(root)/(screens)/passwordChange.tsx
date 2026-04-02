import { View, Text, TouchableOpacity, TextInput, Modal } from 'react-native'
import React, { useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ChevronLeft, CircleX, Delete } from 'lucide-react-native'
import { router } from 'expo-router'
import Button from '@/components/Button'

const passwordChange = () => {
    
    const [modalVisible, setModalVisible] = useState(false);
    const [paymentModalVisible,setPaymentModalVisible] = useState(false);
    const toggleModal = () => {
        setModalVisible(!modalVisible);
    };

    const togglePaymentModal = () => {
      setPaymentModalVisible(!paymentModalVisible);
    };

  const handleChangeOtp = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };

  const handleKeyPress = (key: string) => {
    const updatedOtp = [...otp];
    for (let i = 0; i < otp.length; i++) {
      if (updatedOtp[i] === '') {
        updatedOtp[i] = key;
        break;
      }
    }
    setOtp(updatedOtp);
  };
  const handleSubmit = () => {

    console.log('OTP entered:', otp.join(''));
    // setIsModalVisible(false);
  };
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
    
    <SafeAreaView className='flex-1 bg-white'>
        <View className='px-4 py-4 flex-row '>
    <TouchableOpacity 
    className='flex-row items-center '
    onPress={() => router.push('/Security')}
    >
        <ChevronLeft size={24} color={"#F69444"}/>
        <Text className='text-[#F4813F] ml-1'>Back</Text>
    </TouchableOpacity>
    <Text className='flex-1 text-center text-lg font-semibold mr-6'>Change Password</Text>
    </View>
    <View className='px-4 py-4 gap-5'>
        <View className='border border-gray-300 rounded-lg h-[55px] p-2'>
            <Text className='text-[10px] text-gray-400 font-Livvic-SemiBold'>Enter New Password</Text>
            <TextInput
             placeholder='Enter Password'
            className='font-Livvic-Bold text-[#828282] text-[14px] mt-3'
            keyboardType='default'
            />
        </View>
        <View className='border border-gray-300 rounded-lg h-[55px] p-2'>
            <Text className='text-[10px] text-gray-400 font-Livvic-SemiBold'>Confirm New Password</Text>
            <TextInput
             placeholder='Enter Password'
            className='font-Livvic-Bold text-[#828282] text-[14px] mt-3'
            />
        </View>
    </View>
    <View>
        <Modal
        animationType='slide'
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        >
            <View className='absolute inset-0 bg-black/50'>
                <View className='absolute bottom-0 w-full bg-white rounded-t-3xl pt-6'>
                <Text className="text-lg font-semibold text-gray-800 mb-4 text-center">Enter OTP</Text>
                <TouchableOpacity className='absolute top-7 right-6' onPress={() => setModalVisible(false)}>
            <CircleX size={24} color={'#F69444'}/>
            </TouchableOpacity> 
            <Text className="text-center text-sm text-gray-600 mb-6">
              Please type the verification code sent to (+234) *****4356
            </Text>
            <View className="flex-row justify-center space-x-2 px-6 mb-8 gap-3">
            {otp.map((digit, index) => (
              <View 
                key={index}
                className={`w-12 h-12 border-2 ${
                  index === activeInput 
                    ? 'border-[#F4813F]' 
                    : digit 
                      ? 'border-gray-300' 
                      : 'border-gray-200'
                } rounded-lg items-center justify-center gap-4`}
              >
                <Text className="text-2xl">{digit}</Text>
              </View>
            ))}
          </View>

          {/* Numpad */}
          <View className="px-6">
            {renderNumpad()}
          </View>
          <View className='mb-5'>
          <TouchableOpacity
          className='justify-center py-3 px-4 bg-secondary-100 items-center'
          onPress={togglePaymentModal}
          >
            <Text className='text-white font-Livvic-Bold text-lg'>VERIFY</Text>
          </TouchableOpacity>
          </View>
            </View>
            </View>
        </Modal> 
    </View>

    <Modal
        animationType='slide'
        transparent={true}
        visible={paymentModalVisible}
        onRequestClose={() => setPaymentModalVisible(false)}
        >
            <View className='absolute inset-0 bg-black/50'>
                <View className='absolute bottom-0 w-full bg-white rounded-t-3xl pt-6'>
                <Text className="text-lg font-semibold text-gray-800 mb-4 text-center">Enter OTP</Text>
                <TouchableOpacity className='absolute top-7 right-6' onPress={() => setPaymentModalVisible(false)}>
            <CircleX size={24} color={'#F69444'}/>
            </TouchableOpacity> 
            <Text className="text-center text-sm text-gray-600 mb-6">
              Please type the verification code sent to (+234) *****4356
            </Text>
          <View className='mb-5'>
            <Button title='VERIFY' />
          </View>

            </View>
            </View>
            
          

        </Modal>
    <View className='bottom-6 flex absolute right-6 left-6'>
        <Button title={'CHANGE PASSWORD'} action={toggleModal}/>

        </View>  
    </SafeAreaView>
  )
}

export default passwordChange