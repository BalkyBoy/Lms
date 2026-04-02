import { View, Text, ImageBackground, Image } from 'react-native';
import React, { useRef } from 'react';
import { useRouter } from 'expo-router'; // For navigation
import PagerView from 'react-native-pager-view';

const Welcome = () => {
  const router = useRouter(); // Access the router for navigation
  const pagerRef = useRef<PagerView>(null);

  return (
    <PagerView
      ref={pagerRef}
      style={{ flex: 1 }}
      initialPage={0}
      onPageSelected={(e) => {
        // Navigate to another screen when the last slide is reached
        if (e.nativeEvent.position === 2) { // Assuming 3 slides (index 2 is the last)
          router.push("/(root)/(auth)/signUp"); // Adjust the route to your desired screen
        }
      }}
    >
      <ImageBackground
        source={require('@/assets/images/Onboarding1.png')}
        className="w-full h-full"
        resizeMode="cover"
      >
        <View className="justify-center items-center flex">
          <Image 
            source={require('@/assets/images/Onboarding3.png')}
            className="mt-32"
            resizeMode="contain"
          />
          <Text className="font-Livvic-Bold text-white text-3xl mt-10">Learning With Fun</Text>
          <Text className="font-Livvic-Bold text-white text-center mx-3 mt-5">
            Explore new skills, deepen existing passions, and get lost in creativity. What you find just might surprise and inspire you.
          </Text>
        </View>
      </ImageBackground>
      <ImageBackground
        source={require('@/assets/images/Onboarding2.png')}
        className="w-full h-full"
        resizeMode="cover"
      >
        <View className="justify-center items-center flex">
          <Image 
            source={require('@/assets/images/Onboarding4.png')}
            className="mt-32"
            resizeMode="contain"
          />
          <Text className="font-Livvic-Bold text-white text-3xl mt-10">Learning With Fun</Text>
          <Text className="font-Livvic-Bold text-white text-center mx-3 mt-5">
            Explore new skills, deepen existing passions, and get lost in creativity. What you find just might surprise and inspire you.
          </Text>
        </View>
      </ImageBackground>
      <ImageBackground
        source={require('@/assets/images/Onboarding1.png')}
        className="w-full h-full"
        resizeMode="cover"
      >
        <View className="justify-center items-center flex">
          <Image 
            source={require('@/assets/images/Onboarding5.png')}
            className="mt-32"
            resizeMode="contain"
          />
          <Text className="font-Livvic-Bold text-white text-3xl mt-5">Learning With Fun</Text>
          <Text className="font-Livvic-Bold text-white text-center mx-3 mt-5">
            Explore new skills, deepen existing passions, and get lost in creativity. What you find just might surprise and inspire you.
          </Text>
        </View>
      </ImageBackground>
    </PagerView>
  );
};

export default Welcome;
