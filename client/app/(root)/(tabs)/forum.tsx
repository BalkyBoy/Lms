import { View, Text, TouchableOpacity,Image, ScrollView, PanResponder, Animated, Share, Modal } from 'react-native'
import React, { useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Bell, Bookmark, CircleX, Dot, Heart, Plus, ShoppingCart } from 'lucide-react-native'
import Search from '@/components/Search';
import { router } from 'expo-router';

const forum = () => {
  const topics = [
    {Image: require('@/assets/images/codingV.png'), name:'Coding'},
    {Image: require('@/assets/images/designV.png'), name:'Design'},
    {Image: require('@/assets/images/fashionV.png'), name:'Fashion Design'},
    {Image: require('@/assets/images/businessV.png'), name:'Business'},
    {Image: require('@/assets/images/networking.png'), name:'Networking'},
  ];

  const posts = [
    {
      author: 'Janet Osbourne',
      avatar: require("@/assets/images/janet.png"),
      date: '27th May',
      title: 'Why should my child code?',
      image: require('@/assets/images/child.png'),
      description: "Let's talk about our children and why they need to learn to code...",
      readTime: '5 mins read',
      comments: '3.6k Comments',
    },

    {
      author: 'Janet Osbourne',
      avatar: require("@/assets/images/janet.png"),
      date: '27th May',
      title: 'Why should my child code?',
      image: require('@/assets/images/child.png'),
      description: "Let's talk about our children and why they need to learn to code...",
      readTime: '5 mins read',
      comments: '3.6k Comments',
    },

    {
      author: 'Janet Osbourne',
      avatar: require('@/assets/images/janet.png'),
      date: '27th May',
      title: 'Why should my child code?',
      image: require('@/assets/images/child.png'),
      description: "Let's talk about our children and why they need to learn to code...",
      readTime: '5 mins read',
      comments: '3.6k Comments',
    },
    {
      author: 'Janet Osbourne',
      avatar: require('@/assets/images/janet.png'),
      date: '27th May',
      title: 'Why should my child code?',
      image: require('@/assets/images/child.png'),
      description: "Let's talk about our children and why they need to learn to code...",
      readTime: '5 mins read',
      comments: '3.6k Comments',
    },
  ];

  const contributors = [
    {name: 'James Alakija', image: require('@/assets/images/potrait.png')},
    {name: "Khadijat Lawal", image: require('@/assets/images/potrait.png')},
    {name: 'Olamide Shekoni', image: require('@/assets/images/potrait.png'),},
    {name: 'Olamide Shekoni', image: require('@/assets/images/potrait.png'),},
    {name: 'Olamide Shekoni', image: require('@/assets/images/potrait.png'),},
    {name: 'Olamide Shekoni', image: require('@/assets/images/potrait.png'),},
  ];
  const buttonPosition = useRef(new Animated.ValueXY({x:300, y:500})).current;
   const panResponder = useRef(
        PanResponder.create({
          onStartShouldSetPanResponder: () => true,
          onPanResponderGrant: () => {
           buttonPosition.extractOffset();
            buttonPosition.setValue({x:0, y:0});
          },
          onPanResponderMove: Animated.event([
            null,
            {dx: buttonPosition.x, dy: buttonPosition.y},
          ],{useNativeDriver:false}),
          onPanResponderRelease:()=> {
            buttonPosition.flattenOffset();
          },
        })
      ).current;
      const [modalVisible, setModalVisible] = useState(false);
        const toggleModal = () => {
              setModalVisible(!modalVisible);
          };
  return (
   <SafeAreaView className='px-5 flex-1 h-full bg-white'>
    <ScrollView className='flex-1 h-full' bounces={false}>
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
            <TouchableOpacity>
              <Bell size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity>
              <ShoppingCart size={24} color="#000" />
            </TouchableOpacity>
          </View>

    </View>
    <ScrollView className='flex-1' bounces={false}>
    <Search/>
    <View className='mt-3  flex-row justify-between items-center'>
      <Text className='font-Livvic-Bold text-lg'>Popular Topics</Text>
      <TouchableOpacity onPress={toggleModal}>
      <Text className='text-secondary-100 font-Livvic-Bold text-sm'>See All</Text>
      </TouchableOpacity>
    </View>
    <View  className="flex flex-row gap-3 mt-1 justify-center">
            {topics.map((topic, index) => (
              <View key={index} className="items-center">
                <View className="w-16 h-16 rounded-full bg-green-500 justify-center items-center">
                  <Image source={topic.Image} className="" resizeMode='contain' />
                </View>
                <Text className="text-xs mt-1 text-center font-Livvic-Medium">{topic.name}</Text>
              </View>
            ))}
          </View>
          <View className='mt-3  flex-row justify-between items-center'>
      <Text className='font-Livvic-Bold text-lg'>Trending Posts</Text>
      <Text className='text-secondary-100 font-Livvic-Bold text-sm'>See More</Text>
    </View>
    {posts.map((post, index) => (
            <TouchableOpacity key={index} className=" p-2 border-b border-gray-200" onPress={()=> router.push('/ForumPost')}>
              <View className="flex-row items-center mb-3">
                <Image source={post.avatar} className="w-12 h-12 rounded-full mr-3" />
                <View className="flex-row items-center flex-1">
                  <Text className="font-Livvic-Bold text-sm">{post.author}</Text>
                  <Dot size={20} color="#676767" className="mx-2" />
                  <Text className="text-gray-500 text-xs">{post.date}</Text>
                </View>
                <TouchableOpacity>
                  <Bookmark size={24} color="#000" />
                </TouchableOpacity>
              </View>
              <View className="flex-row items-start">
                <Image source={post.image} className="w-16 h-16 rounded-lg mr-3" />
                <View className='mt-2'>
                  <Text className="text-base font-Livvic-Bold mb-1">{post.title}</Text>
                  <Text className="text-gray-600 text-xs mb-2 font-Livvic">{post.description}</Text>
                 
                </View>
              </View>
              <View className="flex-row flex-1 gap-4">
                    <Text className="text-gray-500 text-xs font-Livvic-Bold">{post.readTime}</Text>
                    <Text className="text-gray-500 text-xs font-Livvic-Bold">{post.comments}</Text>
                  </View>
            </TouchableOpacity>
          ))}
            <View className='mt-3  flex-row justify-between items-center'>
      <Text className='font-Livvic-Bold text-lg'>Popular Contributors</Text>
      <Text className='text-secondary-100 font-Livvic-Bold text-sm'>See More</Text>
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} bounces={false} 
    contentContainerClassName='flex flex-row mt-1 justify-center mb-6'
    >
      {contributors.map((contributors, index)=>(
        <View key={index} className='items-center'>
          <View className='rounded-full justify-center items-center w-[80px] h-[80px]'>
            <Image source={contributors.image} className='rounded-full w-full h-full' resizeMode='contain'/>
          </View>
          <Text className='mt-1 text-center font-Livvic-Bold'>{contributors.name}</Text>
        </View>
      ))}
    </ScrollView>
    <Animated.View
    style={[buttonPosition.getLayout(), {position:"absolute"}]}
    {...panResponder.panHandlers}
    >
    <TouchableOpacity className=' bg-blue-800 items-center justify-center rounded-full w-16 h-16 ' onPress={()=> router.push('/post')}>
      <Plus size={30} color={"white"}/>
    </TouchableOpacity>
    </Animated.View>
   
          
    </ScrollView>
    <View>
              <Modal
              animationType='slide'
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => setModalVisible(false)}
              >
                  <View className='absolute inset-0 bg-black/50 items-center justify-center'>
                      <View className='absolute w-11/12 bg-white rounded-lg pt-6 h-[282px]'>
                      <View className='flex flex-row justify-between border-b p-4 border-[#EDEDED] mb-5'>
                        <Text className='text-lg font-Livvic-Bold text-[#434343]'>All Topics</Text>
                        <TouchableOpacity className='' onPress={() => setModalVisible(false)}>
                          <CircleX size={24} color={'#434343'}/>
                        </TouchableOpacity>
                      </View>
                      <View  className="flex flex-row gap-3 mt-1 justify-center">
            {topics.map((topic, index) => (
              <View key={index} className="items-center">
                <View className="w-16 h-16 rounded-full bg-green-500 justify-center items-center">
                  <Image source={topic.Image} className="" resizeMode='contain' />
                </View>
                <Text className="text-xs mt-1 text-center font-Livvic-Medium">{topic.name}</Text>
              </View>
            ))}
          </View>
          <View  className="flex flex-row gap-3 mt-3 justify-center">
            {topics.map((topic, index) => (
              <View key={index} className="items-center">
                <View className="w-16 h-16 rounded-full bg-green-500 justify-center items-center">
                  <Image source={topic.Image} className="" resizeMode='contain' />
                </View>
                <Text className="text-xs mt-1 text-center font-Livvic-Medium">{topic.name}</Text>
              </View>
            ))}
          </View>
                  </View>
                  </View>
              </Modal> 
          </View>
    

          </ScrollView>
   </SafeAreaView>
  )
}

export default forum