import { Text, View, ScrollView } from "react-native";
import Header from './Header'
import Body from './Body'
import Footer from './Footer'

export default function Index() {
  return (
    <ScrollView>
    <View className='bg-white'>
      <Header/>
      <Body/>
      <Footer/>
    </View>
    </ScrollView>
  );
}
