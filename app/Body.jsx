import { View } from 'react-native'
import Personal from './Personal'
import MyImage from './MyImage'
import Skills from './Skills'

function Body(){
    return(
        <>
        <View className='flex-row'>
            <Personal/>
            <MyImage/>
            <Skills/>
        </View>
        </>
    )
}

export default Body