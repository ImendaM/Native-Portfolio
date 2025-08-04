import { View, Text, Pressable } from 'react-native'
import { useState, useEffect } from 'react'
import { getDocs, collection } from 'firebase/firestore'
import { db } from './firebase-config'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useRouter } from 'expo-router'

function Blogs(){

    const router = useRouter();

    const [blogList, setBlogList] = useState([]);
    const blogCollectionRef = collection(db, 'blogs');

    useEffect(() => {
        const getBlogs = async () => {
            const data = await getDocs(blogCollectionRef);
            setBlogList(data.docs.map((doc) => ({...doc.data(), id: doc.id})));
        }
        getBlogs();
    }, []);

    return(
        <>
        <View className='bg-white min-h-screen'>
            <View>
                <Text className='text-center mt-[50px]'>Here are some web development{'\n'}topics that I find interesting.</Text>
                <View className='flex justify-center mt-[100px] gap-[10px]'>
                {blogList.map((blog) => {
                    
                    return(
                    <Pressable
                    onPress={async () => {await AsyncStorage.setItem('title', blog.title); console.log(blog.title); router.replace('/BlogPage')}}
                    className='bg-black min-w-[350px] rounded-[10px] mr-auto ml-auto'
                    >
                        <Text className='text-white text-center mt-[30px]'>{blog.title}</Text>
                        <Text className='text-white text-center pt-[50px] pb-[50px]'>{blog.summary}</Text>
                    </Pressable>
                    )
                })}
                </View>
            </View>
        </View>
        </>
    )
}

export default Blogs