import { View, Text, Image,TouchableOpacity, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { router, Tabs } from 'expo-router';
import { Heart, Plus, Smile, Store, X } from 'lucide-react-native';
import Animated, { BounceOut, FadeIn, FadeInUp, FadeOut, FadeOutUp, SlideInDown, SlideInUp, SlideOutDown } from 'react-native-reanimated';

const icons = {
  Home: require('@/assets/icons/Home.png'),
  Courses: require("@/assets/icons/Courses.png"),
  Forum: require('@/assets/icons/Forum.png'),
  Rewards: require('@/assets/icons/rewards.png'),
};

const TabIcon = ({ focused, icon, title }: { focused: boolean; icon: any; title: string }) => (
  <View className="items-center flex-1 flex flex-col mt-3">
    <View className={`${focused ? 'bg-orange-500' : 'bg-transparent'} rounded-full px-4 py-3 justify-center`}>
      <Image
        source={icon}
        resizeMode="contain"
        className="w-6 h-6"
        tintColor={focused? 'white': ''}
      />
    </View>
    <Text
      className={`mt-1 text-xs w-full ${
        focused ? 'text-orange-500 font-Livvic-Medium' : 'text-gray-400 font-Livvic'
      }`}
    >
      {title}
    </Text>
  </View>
);

const TabsLayout = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);
  return (
    <View className='flex-1'>
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: 'white',
          position: 'absolute',
          borderTopColor: '#0061FF1A',
          borderTopWidth: 1,
          minHeight: 70,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon icon={icons.Home} title="Home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: 'Courses',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.Courses} title="Courses" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="forum"
        options={{
          title: 'Forum',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon icon={icons.Forum} title="Forum" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: 'Rewards',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.Rewards} title="Rewards" focused={focused} />
          ),
        }}
      />
    </Tabs>
    <View className='absolute bottom-14 left-1/2 -translate-x-1/2'>
    <TouchableOpacity
    onPress={toggleMenu}
    className='items-center justify-center h-16 w-16 bg-primary-100 rounded-full shadow-lg'
    >
      {open ? <X size={24} color={'white'}/> : <Plus size={24} color='white'/>}
    </TouchableOpacity>
    </View>
    {open && (
      <Animated.View 
      exiting={FadeOut.springify()}
      className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-transparent rounded-lg p-4 flex-row gap-5 justify-center">
      <TouchableOpacity
      className='items-center p-5 bg-green-500 rounded-full mb-3'
      onPress={()=> router.push('/(root)/(screens)/Shop')}
      >
        <Store size={24} color={'white'}/>
      </TouchableOpacity>
      <TouchableOpacity
      className='items-center p-5 bg-green-500 rounded-full mb-3 bottom-10'
      onPress={()=> router.push('/(root)/(tabs)/courses')}
      >
        <Heart size={24} color={'white'}/>
      </TouchableOpacity>
      <TouchableOpacity
      className='items-center p-5 bg-green-500 rounded-full mb-3'
      onPress={()=> router.push('/(root)/(tabs)/rewards')}
      >
        <Smile size={24} color={'white'}/>
      </TouchableOpacity>
    </Animated.View>

    )}
    </View>
  );
};
const styles = StyleSheet.create({
  icon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
});

export default TabsLayout;
