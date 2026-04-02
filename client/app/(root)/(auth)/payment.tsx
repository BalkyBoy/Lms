import { View, Text, ImageBackground, TouchableOpacity,Image, TextInput } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ChevronLeft } from 'lucide-react-native'
import images from '@/constants/images'
import { router } from 'expo-router'
import Button from '@/components/Button'

const payment = () => {
  return (
    <SafeAreaView className='flex flex-1 h-full bg-white'>
        <ImageBackground source={images.Header} resizeMode='cover' className='w-full h-[138px]'>
              <View className='flex  mt-2'>
              <View className='flex flex-row items-center'>
              <ChevronLeft size={24} color={"white"}/>
                <TouchableOpacity onPress={() => router.push('/(root)/(auth)/membership')}>
                  <Text className="text-white  font-Livvic-SemiBold text-sm">Back</Text>
                </TouchableOpacity>
                </View>
              </View>
              <View className='flex justify-center items-center flex-1'>
                  <Text className='text-white text-[18px] font-Livvic-Bold'>Make Payment</Text>
                </View>
              </ImageBackground>
              <View className='p-4'>
                <View className='border rounded-lg p-6 flex-row justify-between mb-3 border-secondary-100 w-full items-center'>
                          <View>
                          <Text className='text-[12px] text-black font-Livvic-SemiBold' >Pay Per Month</Text>
                          <Text className='font-Livvic-Bold text-black text-[25px]'>N 2,500</Text>
                          </View>
                          <TouchableOpacity className='border border-secondary-100 rounded-lg px-4 py-2'>
                            <Text className='text-secondary-100 font-Livvic-Bold text-[10px]' onPress={()=> router.push('/(root)/(auth)/payment')}>SELECTED</Text>
                          </TouchableOpacity>
                        </View>
                <View className='flex flex-row w-full gap-2  justify-center mb-3'>
                    <TouchableOpacity className='w-[105px] h-[97px] bg-white rounded-lg  items-center justify-center'>
                        <View className='flex flex-row gap-1'>
                            <Image source={images.Visa} resizeMode='contain'/>
                            <Image source={images.MasterCard} resizeMode='contain'/>
                        </View>
                        <Text className='font-Livvic-SemiBold text-[14.34px]'>Credit card</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className='w-[105px] h-[97px]  bg-white rounded-lg items-center justify-center'>
                        <View className='flex'>
                            <Image source={images.Paypal} resizeMode='contain'/>
                        </View>
                        <Text className='font-Livvic-SemiBold text-[14.34px]'>Paypal</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className='w-[105px] h-[97px] bg-white rounded-lg  items-center justify-center'>
                        <View className='flex'>
                            <Image source={images.ApplePay} resizeMode='contain'/>
                        </View>
                        <Text className='font-Livvic-SemiBold text-[14.34px]'>Apple Pay</Text>
                    </TouchableOpacity>
                </View>
                <View className='w-full h-[212.9154510498047px] rounded-lg bg-[#008000] relative p-3'>
                  <View className='flex justify-center absolute w-full flex-col p-3'>
                    <View className='flex flex-row justify-between'>
                    <Text>Debit</Text>
                    <Image source={images.MasterCard} resizeMode='contain'/>
                    </View>
                    <View className='flex'>
                  <Text>**** **** **** 0329</Text>
                </View>
                  <View className='flex flex-row justify-between'>
                    <Text>Popoola Emeka</Text>
                    <Text>03/24</Text>
                  </View>
                  </View>
                </View>
          
                <View className='flex mt-4'>
                  <TextInput
                   placeholderTextColor={'black'}
                  placeholder='Card name'
                  className='p-5 border rounded-lg w-full border-[#DCDCDC] font-Livvic  font-black'
                  />
                </View>
                <View className='flex mt-4'>
                  <TextInput
                   placeholderTextColor={'black'}
                  placeholder='Card number'
                  className='p-5 border rounded-lg w-full border-[#DCDCDC] font-Livvic  font-black'
                  />
                </View>
                <View className='flex flex-row gap-1 w-full mt-4'>
                  <TextInput
                   placeholderTextColor={'black'}
                  placeholder='MM/YY'
                  className='p-5 border rounded-lg w-2/3 border-[#DCDCDC] font-Livvic  font-black'
                  />
                   <TextInput
                    placeholderTextColor={'black'}
                  placeholder='CVV'
                  className='p-5 border rounded-lg w-1/3 border-[#DCDCDC] font-Livvic  font-black'
                  />
                </View>
                <View className='flex mt-4'>
                  <TextInput
                  placeholder='Enter Promo code'
                  placeholderTextColor={'black'}
                  className='p-5 border rounded-lg w-full border-[#DCDCDC] font-Livvic mt-2 font-black'
                  />
                </View>                
              </View>
              <View className='bottom-0'>
                <Button title='MAKE PAYMENT' />
                </View>

    </SafeAreaView>
  )
}

export default payment