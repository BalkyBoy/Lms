import { router } from "expo-router";
import { ChevronLeft, ChevronRight, Search } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, ScrollView, SafeAreaView } from "react-native";

const HelpAndSupport = () => {
  const [activeTab, setActiveTab] = useState("FAQs");

  return (
    <SafeAreaView className="flex-1 bg-white">
      
      <View className="flex-row items-center px-4 py-3 ">
         <ChevronLeft size={24} color={"#F69444"}/>
        <TouchableOpacity onPress={() => router.push('/(root)/(screens)/profileSettings')}>
          <Text className="text-orange-500  font-Livvic-SemiBold text-sm">Back</Text>
        </TouchableOpacity>
        <Text className="text-black text-lg font-Livvic-Bold flex-1 text-center mt-2">Help & Support</Text>
      </View>

      
      <View className="flex-row justify-center mt-4">
        <TouchableOpacity
          className={`flex-1 py-3  rounded-full ml-4 mr-4 ${
            activeTab === "FAQs" ? "bg-orange-400" : ""
          }`}
          onPress={() => setActiveTab("FAQs")}
        >
          <Text
            className={`text-base text-center ${
              activeTab === "FAQs" ? "text-white" : "text-gray-500"
            }`}
          >
            FAQs
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 py-3  rounded-full  ml-4 mr-4 ${
            activeTab === "Contact Us" ? "bg-orange-400" : ""
          }`}
          onPress={() => setActiveTab("Contact Us")}
        >
          <Text
            className={`text-base text-center font-Livvic-Bold ${
              activeTab === "Contact Us" ? "text-white" : "text-gray-500"
            }`}
          >
            Contact Us
          </Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row border border-gray-200 w-90 rounded-lg mt-4 mr-4 ml-4 justify-between ">
            <TextInput
              placeholder="Search for Courses e.g Graphic Design"
              className="font-Livvic"
            />
            <TouchableOpacity className='h-14 bg-orange-500 w-14 rounded-r-lg items-center justify-center' onPress={() => router.push("/search")}>
              <Search size={20} color="#fff" />
            </TouchableOpacity>
          </View>

      
      <ScrollView className="mt-4 px-4">
        {activeTab === "FAQs" ? (
          <FAQs />
        ) : (
          <ContactUs />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const FAQs = () => (
  <>

    <View className="bg-orange-50 border border-orange-400 rounded-lg p-4 mb-4">
      <Text className="text-orange-500 font-Livvic-Bold text-lg">What is Skooqs?</Text>
      <Text className="text-gray-600 mt-2 font-Livvic">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua...
      </Text>
    </View>


    {["How to use Skooqs", "Can I create my own course?", "Is Skooqs free to use?"].map(
      (item, index) => (
        <TouchableOpacity
          key={index}
          className="bg-white border border-gray-200 rounded-lg p-4 mb-4 flex-row justify-between items-center"
        >
          <Text className="text-black font-Livvic-Bold">{item}</Text>
          <ChevronRight size={20} color={"#F69444"}/>
                  
          </TouchableOpacity>
      )
    )}
  </>
);

const ContactUs = () => (
  <>
    <Text className="text-black text-lg font-Livvic-Bold">Contact Us</Text>
    <Text className="text-gray-600 mt-2 font-Livvic-Medium">
      Reach out to our Customer Service Representative if you have questions or need our help.
    </Text>

    {["Contact us on Twitter", "Contact us on Instagram", "Contact us via Email", "Contact us via Our Website"].map(
      (item, index) => (
        <TouchableOpacity
          key={index}
          className="bg-white border border-gray-200 rounded-lg p-4 my-4 flex-row justify-between items-center"
        >
          <Text className="text-black font-Livvic-Bold">{item}</Text>
          <ChevronRight size={20} color={"#F69444"}/>
        </TouchableOpacity>
      )
    )}
  </>
);

export default HelpAndSupport;
