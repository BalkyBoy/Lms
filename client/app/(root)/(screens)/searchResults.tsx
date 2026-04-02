import { View, Text, FlatList, TouchableOpacity,Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Card, { LatestCard } from '@/components/Card'
import { Bell, Filter, ShoppingCart } from 'lucide-react-native'
import { router } from 'expo-router'
import Search from '@/components/Search'



const searchResults = () => {
  return (
    <SafeAreaView className='flex-1 h-full bg-white px-5'>
      <FlatList
      data={[1,2,3,4]}
                numColumns={2}
                renderItem={({item})=><Card/>}
                keyExtractor={(item)=> item.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerClassName='flex gap-5'
                ListHeaderComponent={
                  <View>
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
                 </View>
                 <View>
                  <Search/>
                  <View className='flex flex-row justify-between w-full' >
                    <View className='w-full flex-row  mt-3 items-center'>
                      <Text className='font-Livvic-Bold text-black'>Showing 100 Results for</Text>
                      <Text className='font-Livvic-Bold text-secondary-100'> Coding</Text>
                    </View>
                    <Filter size={20} color={'#F69444'}/>
                  </View>
                 </View>
                  </View>
                }
      />
    </SafeAreaView>
  )
}

export default searchResults