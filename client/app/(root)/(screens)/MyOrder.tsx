import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import { ChevronLeft, FileText } from 'lucide-react-native';
import { router } from 'expo-router';

const orders = [
  {
    id: 1,
    title: 'Introduction to Programming for Teens',
    vendor: 'Skooqs Technologies',
    price: 3500.00,
    receipt: 'Popoola Receipt.pdf',
    fileSize: '2.5 KB',
    image: require("@/assets/images/InformationComm.png")
  },
  {
    id: 2,
    title: 'Introduction to Programming for Teens',
    vendor: 'Skooqs Technologies',
    price: 3500.00,
    receipt: 'Popoola Receipt.pdf',
    fileSize: '2.5 KB',
    image: require('@/assets/images/InformationComm.png')
  },
  {
    id: 3,
    title: 'Introduction to Programming for Teens',
    vendor: 'Skooqs Technologies',
    price: 3500.00,
    receipt: 'Popoola Receipt.pdf',
    fileSize: '2.5 KB',
    image: require('@/assets/images/InformationComm.png')
  },
  {
    id: 4,
    title: 'Introduction to Programming for Teens',
    vendor: 'Skooqs Technologies',
    price: 3500.00,
    receipt: 'Popoola Receipt.pdf',
    fileSize: '2.5 KB',
    image: require('@/assets/images/InformationComm.png')
  },
  {
    id: 5,
    title: 'Introduction to Programming for Teens',
    vendor: 'Skooqs Technologies',
    price: 3500.00,
    receipt: 'Popoola Receipt.pdf',
    fileSize: '2.5 KB',
    image: require('@/assets/images/InformationComm.png')
  },
];

export default function MyOrders() {
  const OrderCard = ({ order }) => (
    <View className="flex-row p-4 border-b border-gray-200">
      <Image 
        source={order.image}
        className="w-16 h-16 rounded-lg"
      />
      <View className="flex-1 ml-3">
        <Text className="text-base font-Livvic-SemiBold">{order.title}</Text>
        <Text className="text-gray-500 text-sm mb-1 font-Livvic-SemiBold">{order.vendor}</Text>
        <Text className="font-Livvic-SemiBold mb-1">NGN {order.price.toLocaleString()}</Text>
        <TouchableOpacity className="flex-row items-center">
          <FileText size={16} color="#F4813F" />
          <View className="flex-row items-center">
            <Text className="text-[#F4813F] ml-1 font-Livvic-SemiBold">{order.receipt}</Text>
            <Text className="text-gray-400 text-xs ml-1 font-Livvic-SemiBold">({order.fileSize})</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 py-4">
        <TouchableOpacity className="flex-row items-center" onPress={() => router.push('/(root)/(screens)/profileSettings')}>
          <ChevronLeft size={24} color="#F4813F" />
          <Text className="text-[#F4813F] ml-1 font-Livvic-Medium">Back</Text>
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-Livvic-Bold">My Orders</Text>
      </View>

      <ScrollView className="flex-1">
        {orders.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}