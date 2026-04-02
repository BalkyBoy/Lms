import { View, Text, TouchableOpacity, Image, FlatList, ImageBackground, ScrollView } from 'react-native'
import React from 'react'
import { Bell, ShoppingCart } from 'lucide-react-native'
import Search from '@/components/Search'
import Card, { LatestCard } from '@/components/Card'
import { router } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const home = () => {
  const categories = [
    {
      id: "1",
      title: "Technology",
      image: require("@/assets/images/Technology.png"),
    },
    { id: "2", title: "Design", image: require("@/assets/images/Design.png") },
    {
      id: "3",
      title: "Video Editing",
      image: require("@/assets/images/Video.png"),
    },
    {
      id: "4",
      title: "Artificial Intelligence",
      image: require("@/assets/images/Technology.png"),
    },
  ];
  return (
    <SafeAreaView className=' bg-white h-full'>
          <FlatList
          data={[1,2,3,4]}
          numColumns={2}
          renderItem={({item})=><LatestCard/>}
          keyExtractor={(item)=> item.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerClassName='flex gap-5  px-4'
          ListHeaderComponent={
            <View className=''>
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
                    <View className="flex-row gap-4 flex items-center">
                         <TouchableOpacity onPress={()=> router.push('/(root)/(screens)/NotificationScreen')}>
                           <Bell size={24} color="#000" />
                         </TouchableOpacity>
                         <TouchableOpacity>
                           <ShoppingCart size={24} color="#000" />
                         </TouchableOpacity>
                       </View>
             
                 </View>
    <View className=''>
      <Text className='font-Livvic-Bold text-2xl mt-2'>Welcome, Popoola</Text>
      <Search/>
      <View className='w-full flex-row justify-between mt-3 items-center'>
      <Text className='font-Livvic-Bold text-2xl'>Recommended for You</Text>
      <Text className='font-Livvic-Bold text-primary-100 text-xs'>See all</Text>
      </View>
    <FlatList
    data={[1,2,3,4]} renderItem={({item})=><Card/>} keyExtractor={(item)=> item.toString()}
    horizontal
    bounces={false}
    showsHorizontalScrollIndicator={false}
    contentContainerClassName='flex gap-4'
    />
    <View className='w-full flex-row justify-between mt-3 items-center'>
      <Text className='font-Livvic-Bold text-2xl'>Categories</Text>
      <TouchableOpacity onPress={()=> router.push('/(root)/(screens)/categories')}>
        <Text className='font-Livvic-Bold text-primary-100 text-xs'>Browse All</Text>
      </TouchableOpacity>
      </View>
      <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10, marginTop:5,}}
          >
            {categories.map((category) => (
              <TouchableOpacity key={category.id} className="w-[200px] h-[85px] rounded-lg overflow-hidden">
                <ImageBackground
                  source={category.image}
                  className="w-full h-full justify-center items-center"
                  imageStyle={{ borderRadius: 10, opacity: 0.8 }}
                >
                  <Text className="text-white text-base font-Livvic-Bold">
                    {category.title}
                  </Text>
                </ImageBackground>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View className='w-full flex-row justify-between mt-3 items-center'>
      <Text className='font-Livvic-Bold text-2xl'>Latest Courses</Text>
      <Text className='font-Livvic-Bold text-primary-100 text-xs'>See all</Text>
      </View>
          </View>
            </View>
          }
          ListFooterComponent={
            <View>
              <View className='w-full flex-row justify-between mt-3 items-center'>
      <Text className='font-Livvic-Bold text-2xl'>Latest Courses</Text>
      <Text className='font-Livvic-Bold text-primary-100 text-xs'>See all</Text>
      </View>
      <FlatList
    data={[1,2,3,4]} renderItem={({item})=><Card/>} keyExtractor={(item)=> item.toString()}
    horizontal
    bounces={false}
    showsHorizontalScrollIndicator={false}
    contentContainerClassName='flex gap-4'
    />
    <View className='w-full flex-row  mt-3 items-center'>
      <Text className='font-Livvic-Bold text-2xl'>Top Courses</Text>
      <Text className='font-Livvic-Bold text-secondary-100 text-2xl'> Design</Text>
      </View>
      <FlatList
    data={[1,2,3,4]} renderItem={({item})=><Card/>} keyExtractor={(item)=> item.toString()}
    horizontal
    bounces={false}
    showsHorizontalScrollIndicator={false}
    contentContainerClassName='flex gap-4 mb-10'
    />
    
            </View>
            
          }
          />
   
    </SafeAreaView>
    
  )
}

export default home