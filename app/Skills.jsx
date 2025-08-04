import { View, Text } from 'react-native'

function Skills(){
    return(
        <>
        <View>
            <Text>Web Designer</Text>
            <Text className='mt-[10px] mb-[10px]'>Skills:</Text>
            <View className='flex flex-col gap-[20px]'>
                <View className='flex-row gap-[5px]'>
                    <Text>HTML</Text>
                    <Text>CSS</Text>
                </View>
                <View className='flex-row gap-[5px]'>
                    <Text>Javascript</Text>
                    <Text>React</Text>
                </View>
                <View className='flex-row gap-[5px]'>
                    <Text>TailwindCSS</Text>
                    <Text>Firebase</Text>
                </View>
            </View>
        </View>
        </>
    )
}

export default Skills