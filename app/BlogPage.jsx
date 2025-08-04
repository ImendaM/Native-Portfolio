import { View, Text } from 'react-native'
import { useState, useEffect } from 'react'
import { db } from './firebase-config'
import { getDocs, collection } from 'firebase/firestore'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'

function BlogPage(){
    const router = useRouter();

    const [blog, setBlog] = useState(null);
    const [blogTitle, setBlogTitle] = useState('');

   useEffect(() => {
  const loadTitle = async () => {
    const title = await AsyncStorage.getItem('title');
    console.log(title);
    if (title) setBlogTitle(title);
  };

  loadTitle();
}, []);

useEffect(() => {
  const fetchBlog = async () => {
    if (!blogTitle) return;

    try {
      const querySnapshot = await getDocs(collection(db, 'blogs'));
      const blogList = [];
      querySnapshot.forEach((doc) => {
        blogList.push(doc.data());
      });

      const matched = blogList.find((b) => b && b.title === blogTitle);
      if (!matched) {
        alert('Blog not found');
        router.replace('/');
      } else {
        setBlog(matched);
      }
    } catch (error) {
      console.error('Failed to fetch blog', error);
      alert('Error loading blog');
    }
  };

  fetchBlog();
}, [blogTitle]);

    return(
        <>
        <View className='bg-white min-h-screen flex flex-col justify-center items-center'>
            <View className='bg-black flex flex-col min-h-[500px] rounded-[10px] pl-[50px] pr-[50px]'>
                { blog ? (
                    <>
                    <Text className='text-center text-white pt-[50px]'>{blog.title}</Text>
                    <Text className='text-center text-white mt-[50px]'>{blog.content}</Text>
                    </>
                ) : (
                     <Text className="text-center text-white pt-[50px]">Loading...</Text>
                )}
            </View>
        </View>
        </>
    )
}

export default BlogPage