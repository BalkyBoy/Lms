import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native'
import React, { useState } from 'react'
import { Clipboard, Image, Paperclip } from 'lucide-react-native';

const post = () => {
    const [text, setText] = useState('');
  return (
    <SafeAreaView className='flex-1 h-full'>
    <View className="flex-1 p-4">
    <Text className="text-xl font-bold text-center mb-4">Create Post</Text>
    <TextInput
      className=" rounded-lg w-full h-80 text-lg"
      placeholder="Type Something..."
      multiline
      value={text}
      onChangeText={setText}
    />
    <View className="flex-row justify-between items-center mt-4 border-t">
      <View className="flex-row space-x-4 mt-3 items-center justify-center">
        <TouchableOpacity className="p-2">
          <Image size={20} color={"gray"}/>
        </TouchableOpacity>
        <TouchableOpacity className="p-2">
          <Paperclip size={20} color={"gray"}/>
        </TouchableOpacity>
      </View>
      <TouchableOpacity className="bg-orange-500 px-6 py-3 rounded-lg">
        <Text className="text-white font-bold">SEND</Text>
      </TouchableOpacity>
    </View>
  </View>
  </SafeAreaView>
  )
}

export default post