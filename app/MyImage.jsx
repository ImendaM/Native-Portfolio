import { Image } from 'react-native'

function MyImage(){
    return(
        <>
        <Image 
        source={require('../assets/images/Person.png')}
        style={{ height: 120, width: 120 }}
        />
        </>
    )
}

export default MyImage