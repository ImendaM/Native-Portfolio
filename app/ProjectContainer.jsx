import { View, Text, Image } from 'react-native'

function ProjectContainer(){
    return(
        <>
        <View className='flex-col gap-[10px] pb-[50px] mt-[30px] mr-[20px] ml-[20px]'>
            <View className='border-[5px] rounded-[10px] p-[5px]'>
                <Text>Online Store</Text>
                <Text>This is a basic online store project.</Text>
                <View className='flex-row justify-center'>
                <Image 
                source={require('../assets/images/Github.png')}
                style={{ height: 100, width: 100 }} />
                <Image/>
                </View>
            </View>
             <View className='border-[5px] rounded-[10px] p-[5px]'>
                <Text>Project Management</Text>
                <Text>This helps users manage their projects.</Text>
                <View className='flex-row justify-center'>
                <Image 
                source={require('../assets/images/Github.png')}
                style={{ height: 100, width: 100 }} />
                <Image/>
                </View>
            </View>
             <View className='border-[5px] rounded-[10px] p-[5px]'>
                <Text>Personal Project</Text>
                <Text>This is a description of my personal project.</Text>
                <View className='flex-row justify-center'>
                <Image 
                source={require('../assets/images/Github.png')}
                style={{ height: 100, width: 100 }} />
                <Image/>
                </View>
            </View>
        </View>
        </>
    )
}

export default ProjectContainer