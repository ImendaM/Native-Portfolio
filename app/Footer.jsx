import { View, Text } from 'react-native'
import ProjectContainer from './ProjectContainer'

function Footer(){
    return(
        <>
        <View>
            <Text className='mt-[30px] text-center'>Projects</Text>
           <ProjectContainer/> 
        </View>
        </>
    )
}

export default Footer