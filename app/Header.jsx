import { View, Text } from 'react-native'
import { Video } from 'expo-av'
import { Link } from 'expo-router'


function Header(){
    return(
        <>
        <View className='flex-col mt-[10px] mb-[100px]'>
            <View className='flex-row justify-between mb-[100px]'>
                <Link href='/Login' className='text-center border-[2px] min-w-[50px] ml-[5px] p-[3px]'>Login</Link>
                <Text>John Doe</Text>
                <Link href='/Blogs' className='text-center border-[2px] min-w-[50px] mr-[5px] p-[3px]'>Blogs</Link>
            </View>
            <View>
                <Video 
            source={require('../assets/images/Animation.mp4')}
            style={{ width: 300, height: 320, marginLeft: 'auto', marginRight: 'auto' }} 
            shouldPlay
            isLooping
            muted
            />
            </View>
        </View>
        </>
    )
}

export default Header