import { View, Text, TextInput, Button, Pressable } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Link, useRouter } from 'expo-router'
import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase-config'

function Login(){
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

   async function signInWithEmail(){
    setError('');
    try {
        await signInWithEmailAndPassword(auth, email, password);
        await AsyncStorage.setItem('email', email);
        router.replace('/Admin')
    } catch (error) {
        setError(error.message);
        console.log(error.message);
    }
   }

    return(
        <>
        <View className='flex-col min-h-screen bg-white items-center justify-center'>
            <View className='flex-col items-center bg-black rounded-[10px] min-h-[500px] pl-[50px] pr-[50px]'>
                <Text className='text-white mt-[60px]'>Login</Text>
                <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder='Email'
                placeholderTextColor='white'
                className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px] '/>
                <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder='Password'
                placeholderTextColor='white'
                className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px] mb-[50px]'/>
                <Pressable 
                onPress={signInWithEmail}
                className='bg-yellow-700 rounded-[10px] pt-[15px] pb-[15px] min-w-[200px]'>
                    <Text className='text-white text-center'>Login</Text>
                </Pressable>
                <Link href='/ForgotPassword' className='text-white mt-[20px]'>Forgot Password</Link>
            </View>
        </View>
        </>
    )
}

export default Login