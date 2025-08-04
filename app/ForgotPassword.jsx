import { View, Text, TextInput, Button, Pressable } from 'react-native'

function ForgotPassword(){
    return(
        <>
        <View className='flex-col min-h-screen items-center justify-center'>
            <View className='flex-col bg-black min-h-[500px] rounded-[10px] pl-[50px] pr-[50px]'>
                <Text className='mt-[50px] text-white text-center'>Forgot Password</Text>
                <TextInput
                placeholder='Enter your email'
                placeholderTextColor='white'
                className='border-b-[2px] border-white pl-[10px] min-w-[280px] mt-[45px]'
                />
                <Pressable className='mt-[50px] bg-yellow-700 rounded-[10px] pb-[15px] pt-[15px]'>
                    <Text className='text-white text-center'>Send me a reset link</Text>
                </Pressable>
            </View>
        </View>
        </>
    )
}

export default ForgotPassword