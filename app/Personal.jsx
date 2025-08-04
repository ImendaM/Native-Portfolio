import { View, Text, Image } from 'react-native'

function Personal(){
    return(
        <>
        <View>
            <Text className='text-center'>John Doe</Text>
            <Text className='ml-[5px]'>I enjoy integrating{'\n'}different UIs that{'\n'}resonate with users.</Text>
            <View className='flex-row'>
            <Image 
            source={require('../assets/images/Github.png')}
            style={{ width: 50, height: 50 }}
            />
            <Image 
            source={require('../assets/images/Linkedin.png')}
            style={{ width: 50, height: 50 }}
            />
            </View>
        </View>
        </>
    )
}

export default Personal