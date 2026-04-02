import { View, Text, TouchableOpacity,ScrollView, Image, TextInput, Modal, FlatList  } from 'react-native'
import React, { useEffect, useState } from 'react';
import { ChevronLeft, CircleX } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import { router } from 'expo-router';
import axios from 'axios'
import * as ImagePicker from 'expo-image-picker';


// const [userId, setUserId] = useState('');
// useEffect(()=> {
//     axios.get('http://172.20.10.2:5000/api/user/profile',{
//         headers:{
//             Authorization:`Bearer ${yourAuthtoken}`,
//         },
//     })
//     .then((response)=>{
//         setUserId(response.data.userId);
//     })
//     .catch((error)=> console.error(error));
// },[]);


const EditProfile = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedAvatar, setSelectedAvatar] = useState<{ uri: string } | null>(null);
    const handleSaveProfile = async()=>{
        try{
            const response = await axios.put('http://172.20.10.2:5000/api/update-profile', {
                userId: "USER_ID",
                fullname,
                phoneNumber,
                email,
                username,
                avatar: selectedAvatar?.uri ||""
            });
            alert(response.data.message);
        }catch(error){
            console.error('Error updating:',error);
            alert('Failed to update profile');
        }
    } 
    const toggleModal = () => {
        setModalVisible(!modalVisible);
    };
    const avatars =[
        require('@/assets/images/Profile Image#.png'),
        require('@/assets/images/Profile Image1.png'),
        require('@/assets/images/Profile Image2.png'),
        require('@/assets/images/Profile Image3.png'),
        require('@/assets/images/Profile Image4.png'),
        require('@/assets/images/Profile Image@.png'),
    ];
    const handleAvatarSelect = (avatar: React.SetStateAction<{ uri: string; } | null>) => {
        setSelectedAvatar(avatar);
        setModalVisible(false);
    };
    const pickImage = async()=> {
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes:ImagePicker.MediaTypeOptions.Images,
          allowsEditing:true,
          aspect:[1, 1],
          quality:1,
        });
        if(!result.canceled){
          setSelectedAvatar({uri:result.assets[0].uri});
          setModalVisible(false)
        }
      };
    const [phoneNumber, setPhoneNumber] = useState('')
    const [fullname, setFullname] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')

  return (
   <SafeAreaView className='flex-1 bg-white '>
    <View className='flex-row px-4 py-4'>
        <TouchableOpacity className='flex-row items-center' onPress={() => router.push('/(root)/(screens)/profileSettings')}>
        <ChevronLeft size={24} color={'#F69444'}/>
        <Text className='text-secondary-100 font-Livvic-Bold'>Back</Text>
        </TouchableOpacity>
        <Text className=' text-2xl flex-1  text-center font-Livvic-Bold'>Edit Profile</Text>
        
        
    </View>
    <ScrollView className='flex-1 px-4'>
        <TouchableOpacity className='items-center mt-6 justify-center' onPress={toggleModal}>
            <View className='relative'>
                <Image
                 source={selectedAvatar||require('@/assets/images/ProfileImage.png')}
              className="w-32 h-32 rounded-full object-contain"
                /> 
            </View>
        </TouchableOpacity>
        <View className='border border-gray-300 rounded-lg h-14 mt-5'>
            <Text className='text-sm text-gray-600 px-2 font-Livvic'>Full name</Text>
            <TextInput
            placeholderTextColor={"black"}
            placeholder='Popoola'
            className='p-2 font-Livvic-Bold'
            value={fullname}
            onChangeText={setFullname}
            />
        </View>
        <View className='border border-gray-300 rounded-lg h-14 mt-5'>
            <Text className='text-sm text-gray-600 px-2 font-Livvic'>Phone Number</Text>
            <TextInput
            placeholderTextColor={"black"}
            className='p-2 font-Livvic-Bold'
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType='number-pad'
            />
        </View>
        <View className='border border-gray-300 rounded-lg h-14 mt-5'>
            <Text className='text-sm text-gray-600 px-2 font-Livvic'>Email Address</Text>
            <TextInput
            placeholder='popoolaemeka@gmail.com'
            placeholderTextColor={"black"}
             keyboardType='email-address'
             className='p-2 font-Livvic-Bold'
             value={email}
             onChangeText={setEmail}
            />
        </View>
        <View className='border border-gray-300 rounded-lg h-14 mt-5'>
            <Text className='text-sm text-gray-600 px-2 font-Livvic'>Username</Text>
            <TextInput
           placeholder='@popoolaemeka'
           placeholderTextColor={"black"}
           className='p-2 font-Livvic-Bold'
           value={username}
           onChangeText={setUsername}
            />
        </View>
        <View className='mt-80'>
        <Button title={'SAVE CHANGES'} />

        </View>
       
    </ScrollView>
    <Modal
    animationType='slide'
    transparent={true}
    visible={modalVisible}
    onRequestClose={() => setModalVisible(false)}
    >
        <View className='absolute inset-0 bg-black/50'>
        <View className='absolute bottom-0 w-full bg-white rounded-t-3xl pt-6 h-96'>
            <View className='items-center justify-center'>
            <Text className='text-xl font-Livvic-SemiBold mb-4 text-center'>Select an Avatar</Text>
            <TouchableOpacity className='absolute top-1 right-6' onPress={() => setModalVisible(false)}>
            <CircleX size={24} color={'#F69444'}/>
            </TouchableOpacity>
            <FlatList
            data={avatars}
            numColumns={3}
            keyExtractor={(item, index)=> index.toString()}
            renderItem={({item})=> (
                <TouchableOpacity
                onPress={() => handleAvatarSelect(item)}
                className='m-2 items-center'
                >
                    <Image source={item} className='w-20 h-20 rounded-full'/>
                </TouchableOpacity>
            )}
            />
            </View>
            <View className='mt-4'>
            <Button title='APPLY' action={()=> setModalVisible(false)}/>
            </View>
           
            
        </View>
        </View>
    </Modal>
   </SafeAreaView>
  )
}

export default EditProfile;