import { View, Text, SafeAreaView, TouchableOpacity, Image, ScrollView, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native'
import { useState } from 'react'
import { ChevronLeft, MoreVertical, Heart, LockKeyhole, Star, CircleX, ShoppingCart, X, Share } from 'lucide-react-native'
import { router } from 'expo-router'

const CourseDetails = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [isLiked, setIsLiked] = useState(false)
  const [modalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
        setModalVisible(!modalVisible);
    };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <View>
            <View>
              <View className="p-1">
                <Text className="text-xs font-bold font-['Livvic-Bold'] mt-1 mb-1">COURSE DESCRIPTION</Text>
                <Text className="font-['Livvic-Regular'] text-xs leading-[15px]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium illo magni minima perferendis excepturi doloremque, dolores neque. Cumque, provident accusamus praesentium, obcaecati aut mollitia delectus sit quam tenetur, maxime iure.
                </Text>
                <Text className="text-[#F69444]">Read More...</Text>
              </View>
            </View>
            
            <View className="p-1">
              <Text className="text-xs font-bold font-['Livvic-Bold'] mt-1 mb-1">LEARNING OUTCOMES</Text>
              <View className="gap-2">
                <Text className="text-sm font-['Livvic-Regular'] text-[#222222]">1. Complete animation and use of Pictobox</Text>
                <Text className="text-sm font-['Livvic-Regular'] text-[#222222]">2. Making Animations using codes</Text>
                <Text className="text-sm font-['Livvic-Regular'] text-[#222222]">3. Understand the use of AI extensions</Text>
                <Text className="text-sm font-['Livvic-Regular'] text-[#222222]">4. Practical Assignments at the end of every session</Text>
              </View>
            </View>

            <View className="p-1">
              <Text className="text-xs font-bold font-['Livvic-Bold'] mt-1 mb-1">WHAT YOU NEED</Text>
              <View className="gap-2">
                <Text className="text-sm font-['Livvic-Regular'] text-[#222222]">1. A Laptop or Desktop</Text>
                <Text className="text-sm font-['Livvic-Regular'] text-[#222222]">2. Pictobox</Text>
                <Text className="text-sm font-['Livvic-Regular'] text-[#222222]">3. Internet connection</Text>
              </View>
            </View>
            
            <View className="p-1">
              <Text className="text-xs font-bold font-['Livvic-Bold'] mt-1 mb-1">MENTOR</Text>
              <View className="flex-row items-center">
                <Image 
                  source={require("@/assets/images/Emily.png")}
                  className="w-[50px] h-[50px] rounded-full mr-1"
                />
                <View className="flex-1">
                  <Text className="text-lg font-bold font-['Livvic-Bold']">Emily Whitehouse</Text>
                  <Text className="font-['Livvic-Regular']">Full Stack Engineer</Text>
                </View>
              </View>
            </View>
          </View>
        )

      case 'lessons':
        return (
          <View className="gap-[3px]">
            <View className="p-1">
              <Text className="text-xs font-bold font-['Livvic-Bold'] mt-1 mb-1">Module 1</Text>
            </View>
            
            {/* Module 1 Lessons */}
            {renderModuleItem("Getting Started with Programming", "1.1", "5 Minutes")}
            {renderModuleItem("Introduction to Programming", "1.2", "5 Minutes")}
            {renderModuleItem("Understanding HTML and CSS", "1.3", "5 Minutes")}
            {renderModuleItem("Quiz", "1.4", "5 Minutes")}
            {renderModuleItem("Working with font styles", "1.1", "5 Minutes")}
            {renderModuleItem("Making a gradient background", "1.5", "5 Minutes")}
            {renderModuleItem("Saving Your Project", "1.6", "5 Minutes")}
            {renderModuleItem("Write your First \"Hello World\"", "Assignment 1", "5 Minutes", true)}
            
            <View className="gap-[3px]">
              <View className="p-1">
                <Text className="text-xs font-bold font-['Livvic-Bold'] mt-1 mb-1">Module 2</Text>
              </View>
              
              {/* Module 2 Lessons */}
              {renderModuleItem("Getting Started with Programming", "1.1", "5 Minutes")}
              {renderModuleItem("Introduction to Programming", "1.2", "5 Minutes")}
              {renderModuleItem("Understanding HTML and CSS", "1.3", "5 Minutes")}
              {renderModuleItem("Quiz", "1.4", "5 Minutes")}
              {renderModuleItem("Working with font styles", "1.1", "5 Minutes")}
              {renderModuleItem("Making a gradient background", "1.5", "5 Minutes")}
              {renderModuleItem("Saving Your Project", "1.6", "5 Minutes")}
              {renderModuleItem("Write your First \"Hello World\"", "Assignment 1", "5 Minutes", true)}
            </View>
          </View>
        )

      case 'reviews':
        return (
          <View>
            <View className="p-1">
              <Text className="text-xs font-bold font-['Livvic-Bold'] mt-1 mb-1">REVIEWS</Text>
            </View>
            <View className="flex-row gap-[5px]">
              <Image source={require("@/assets/images/Reviews.png")} className="w-[50px] h-[50px] rounded-full" />
              <Text className="font-['Livvic-Bold'] text-base font-bold mt-1">Michelle Brown</Text>
            </View>
            <View className="flex-row left-[58px] bottom-[18px] gap-[3px]">
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={15} color="#FDBE49" fill="#FDBE49" />
              ))}
              <Star size={15} color="#FDBE49" fill="#FDBE49" />
              <Text>4/5</Text>
              <Text className="left-[100px]">1 day ago</Text>
            </View>
            <View>
              <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione minus delectus, quae asperiores labore enim facere omnis, ad harum ipsam ea iste in expedita earum cupiditate excepturi suscipit nisi eum?</Text>
            </View>
            <View className="py-[10px] gap-[3px]">
              <Text className="font-['Livvic-Bold'] text-xs font-bold">WRITE A REVIEW</Text>
              <View className="flex-row">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} size={25} color="#FDBE49" fill="#FDBE49" />
                ))}
              </View>
              <KeyboardAvoidingView 
              behavior={Platform.OS === "ios" ? "padding" : 'height' }
              className='flex-1'
              >
              <View className="w-[350px] h-[150px] rounded-[10px] border border-[#DCDCDC] bg-white p-2">
                <TextInput 
                  placeholderTextColor="#E0E0E0"
                  placeholderClassName='p-2'
                  keyboardType="default"
                />
              </View>
              </KeyboardAvoidingView>
              <KeyboardAvoidingView>
              <TouchableOpacity className="w-[100px] h-[40px] border border-[#F69444] left-[250px] rounded-[3px] items-center justify-center top-[5px]">
                <Text className="text-[#F69444]">Submit</Text>
              </TouchableOpacity>
              </KeyboardAvoidingView>
            </View>
          </View>
        )
    }
  }

  const renderModuleItem = (title:string, lessonNumber:string, duration:string, isAssignment: boolean = false) => (
    <View className="border-b border-[#E0E0E0]">
      <View className="flex-row mb-3 mt-3">
        <View className="w-[50px] h-[50px] rounded-[5px] bg-black mr-3"></View>
        <View className="flex-1 flex-col flex gap-3">
          <View className='flex-row justify-between items-center'>
          <Text className="font-['Livvic-Bold'] text-base font-bold mt-1">{title}</Text>
          <LockKeyhole size={18} color="#F69444" />
          </View>
          <View className="flex-row justify-between items-center">
        <Text className="font-['Livvic-Regular'] text-xs bottom-[5px]">{`Lesson ${lessonNumber}`}</Text>
        <Text className={`font-['Livvic-Regular'] text-[8px] ${isAssignment ? 'ml-[186px]' : 'ml-[200px]'}`}>{duration}</Text>
      </View>
        </View> 
      </View>
    </View>
  )

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row justify-between items-center p-4">
        <TouchableOpacity className="flex-row items-center" onPress={() => router.push('/home')}>
          <ChevronLeft size={24} color="#f97316" />
          <Text className="text-[#F69444] font-['Livvic-Regular'] text-sm font-semibold">Back</Text>
        </TouchableOpacity>
        <TouchableOpacity className="p-1" onPress={toggleModal}>
          <MoreVertical size={24} color="#000" />
        </TouchableOpacity>
      </View>
      
      <ScrollView className="flex-1 p-4 flex flex-grow">
        <View className="relative aspect-[16/9] bg-black"></View>
        
        <View className="flex-row justify-between items-center">
          <Text className="font-['Livvic-Bold'] text-xl font-bold mr-4 mt-3 mb-3">Introduction to Programming for Teens</Text>
          <TouchableOpacity onPress={() => setIsLiked(!isLiked)}>
            <Heart size={24} color="#F4813F" fill={isLiked ? "#F4813F" : "none"} className="mt-[15px]" />
          </TouchableOpacity>
        </View>
        
        <Text className="font-['Livvic-Bold'] text-sm mb-3">AGE RANGE: 10-18 YEARS OLD</Text>
        
        <View className="flex-row gap-4 mb-3">
          <Text className="font-['Livvic-Bold'] text-xs font-bold text-gray-500">10 Lessons</Text>
          <Text className="font-['Livvic-Bold'] text-xs font-bold text-gray-500">10 Students Registered</Text>
          <Text className="font-['Livvic-Bold'] text-xs font-bold text-gray-500">⭐ 5.0</Text>
        </View>
        
        <View className="flex-row gap-2 ">
          <View className="bg-[#40B8613D] px-3 py-[3px] rounded-2xl">
            <Text className="font-['Livvic-Bold'] font-bold text-[#40B861]">TECHNOLOGY</Text>
          </View>
          <View className="bg-[#40B8613D] px-3 py-[3px] rounded-2xl">
            <Text className="font-['Livvic-Bold'] font-bold text-[#40B861]">CODING</Text>
          </View>
        </View>
        
        <View className="flex-row border-b border-[#E0E0E0]">
          <TouchableOpacity
            className={`flex-1 py-[10px] items-center ${activeTab === 'overview' ? 'border-b-[5px] border-[#F69444]' : ''}`}
            onPress={() => setActiveTab('overview')}
          >
            <Text className={`font-['Livvic-SemiBold'] text-base font-normal ${activeTab === 'overview' ? 'text-[#F69444]' : ''}`}>
              Course Overview
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-[10px] items-center ${activeTab === 'lessons' ? 'border-b-[5px] border-[#F69444]' : ''}`}
            onPress={() => setActiveTab('lessons')}
          >
            <Text className={`font-['Livvic-SemiBold'] text-base font-normal ${activeTab === 'lessons' ? 'text-[#F69444]' : ''}`}>
              Lessons
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-[10px] items-center ${activeTab === 'reviews' ? 'border-b-[5px] border-[#F69444]' : ''}`}
            onPress={() => setActiveTab('reviews')}
          >
            <Text className={`font-['Livvic-SemiBold'] text-base font-normal ${activeTab === 'reviews' ? 'text-[#F69444]' : ''}`}>
              Reviews
            </Text>
          </TouchableOpacity>
        </View>
        
        {renderTabContent()}
      </ScrollView>
      
      <View className="p-4">
        <View className="flex-row items-baseline mb-3">
          <Text className="text-xl font-['Livvic-Bold'] mr-1">NGN</Text>
          <Text className="text-xl font-['Livvic-Bold']">3,500</Text>
          
          <View className="flex-row gap-[10px] ml-[10px]">
            <TouchableOpacity className="w-[120px] h-[50px] border border-[#F69444] rounded-lg items-center justify-center" onPress={()=> router.push('/(root)/(screens)/Membership')}>
              <Text className="font-['Livvic-Bold'] text-[#F69444] text-xs">CHOOSE A PLAN</Text>
            </TouchableOpacity>
            <TouchableOpacity className="w-[120px] h-[50px] border border-[#F69444] rounded-lg items-center justify-center bg-[#F69444]">
              <Text className="font-['Livvic-Bold'] text-white text-xs">ADD TO CART</Text>
            </TouchableOpacity>
          </View>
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
                      <TouchableOpacity className='border-b flex flex-row p-6 gap-4 border-[#D7D7D7]'>
                        <ShoppingCart size={20} color={'black'}/>
                        <Text className='font-Livvic-Medium text-lg'>View My Cart</Text>
                      </TouchableOpacity>
                      <TouchableOpacity className='border-b flex flex-row p-6 gap-4 border-[#D7D7D7] items-center'>
                        <Share size={20} color={'black'}/>
                        <Text className='font-Livvic-Medium text-lg'>Share Course</Text>
                      </TouchableOpacity>
                      <TouchableOpacity className='border-b flex flex-row p-6 gap-4 border-[#D7D7D7] items-center'>
                        <Heart size={20} color={'black'}/>
                        <Text className='font-Livvic-Medium text-lg'>Add to Wishlist</Text>
                      </TouchableOpacity>
                      <TouchableOpacity className='border-b flex flex-row p-6 gap-4 border-[#D7D7D7] items-center' onPress={()=> setModalVisible(false)}>
                        <X size={20} color={'#FF2B2A'}/>
                        <Text className='font-Livvic-Medium text-lg text-[#FF2B2A] '>Cancel</Text>
                      </TouchableOpacity>
                  </View>
                  </View>
              </Modal> 
          </View>
    </SafeAreaView>
  )
}

export default CourseDetails