import { View, Text, TextInput, TouchableOpacity, PanResponder, Animated } from 'react-native'
import React, { useRef, useState } from 'react'
import { router, useLocalSearchParams, usePathname, useRouter } from 'expo-router';
import  {useDebouncedCallback} from "use-debounce";
import { SearchIcon } from 'lucide-react-native';

const Search = () => {
    const path = usePathname();
    const params = useLocalSearchParams<{query?: string}>();
    const [search, setSearch] = useState(params.query);

    const debouncedSearch = useDebouncedCallback( (text: string)=> router.setParams({query: text}),500)

    const handleSearch = (text: string) =>{
        setSearch(text);
        debouncedSearch(text)
    };
      const router = useRouter();
   


  return (
    <View className='flex flex-row items-center w-full  rounded-lg bg-white border border-gray-400 mt-5'>
        <View className='flex-1 flex-row items-center justify-between'>
            <TextInput
            value={search}
            onChangeText={handleSearch}
            className='text-sm font-Livvic text-black p-4'
            placeholder='Search Topics, People...'
            />
            <TouchableOpacity className='bg-secondary-100 py-5 px-5 rounded-r-lg' onPress={()=> router.push('/search')}>
              <SearchIcon size={15} color={"white"}/>
            </TouchableOpacity>
        </View>
    </View>
  )
}

export default Search