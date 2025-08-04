import { View, Text, Pressable } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react'
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import * as FileSystem from 'expo-file-system'
import { storage } from './firebase-config'

function UploadImage(){

    const [image, setImage] = useState(null);

    async function pickImage(){
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    }

    async function uploadImage(){
        if (!image) {
    alert('No image selected');
    return;
  }

  try {
    const fileBase64 = await FileSystem.readAsStringAsync(image, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const blob = new Blob(
      [Uint8Array.from(atob(fileBase64), c => c.charCodeAt(0))],
      { type: 'image/jpeg' }
    );

    const fileName = `${Date.now()}.jpg`;
    const imageRef = ref(storage, `images/${fileName}`);

    await uploadBytes(imageRef, blob);
    const downloadURL = await getDownloadURL(imageRef);

    console.log('Image uploaded! URL:', downloadURL);
    alert('Upload complete!');
    return downloadURL;
  } catch (error) {
    console.error('Upload failed:', error);
    alert('Failed to upload image.');
  }
    }

    return(
        <>
        <View className='flex-col min-h-screen items-center justify-center'>
                    <View className='flex-col bg-black min-h-[500px] rounded-[10px] mr-[50px] ml-[50px] pl-[50px] pr-[50px]'>
                        <Text className='mt-[50px] text-white text-center'>Upload an image</Text>
                        <Text className='text-white mt-[20px]'>Follow these steps:</Text>
                        <Text className='text-white mt-[20px]'>1. Pick an image</Text>
                        <Text className='text-white mt-[5px]'>2. Click upload file after you have selected an image.</Text>
                        <Pressable 
                        onPress={pickImage}
                        className='mt-[50px] bg-yellow-700 rounded-[10px] pb-[15px] pt-[15px]'>
                            <Text className='text-white text-center'>Pick image</Text>
                        </Pressable>
                        <Pressable 
                        onPress={uploadImage}
                        className='mt-[50px] bg-green-700 rounded-[10px] pb-[15px] pt-[15px]'>
                            <Text className='text-white text-center'>Upload File</Text>
                        </Pressable>
                    </View>
                </View>
        </>
    )
}

export default UploadImage