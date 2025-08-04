import { View, Text, TextInput, Pressable } from 'react-native'
import { useState } from 'react'
import { db } from './firebase-config'
import { addDoc, collection } from 'firebase/firestore'
import { useRouter } from 'expo-router'

function CreateBlog(){

    const router = useRouter();

    const [title, setTitle] = useState('');
    const [summary, setSummary] = useState('');
    const [content, setContent] = useState('');

    async function createPost(){
        const postsCollectionRef = collection(db, 'blogs');
        await addDoc(postsCollectionRef, { title, summary, content });
        router.replace('/Admin');
    }

    return(
        <>
            <View className='flex-col min-h-screen bg-white items-center justify-center'>
                    <View className='flex-col items-center bg-black rounded-[10px] min-h-[500px] pl-[50px] pr-[50px]'>
                        <Text className='text-white mt-[60px]'>Create your blog</Text>
                        <TextInput
                        placeholder='Title'
                        value={title}
                        onChangeText={setTitle}
                        placeholderTextColor='white'
                        className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px] '/>
                        <TextInput
                        placeholder='Summary'
                        value={summary}
                        onChangeText={setSummary}
                        placeholderTextColor='white'
                        className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px] mb-[50px]'/>
                        <TextInput
                        placeholder='Content'
                        value={content}
                        onChangeText={setContent}
                        placeholderTextColor='white'
                        className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px] mb-[50px]'/>
                        <Pressable 
                        onPress={createPost}
                        className='mt-[50px] rounded-[10px] bg-yellow-700 min-w-[200px] pt-[15px] pb-[15px] mb-[50px]'>
                            <Text className='text-white text-center'>Post Blog</Text>
                        </Pressable>
                    </View>
                </View>
        </>
    )
}

export default CreateBlog