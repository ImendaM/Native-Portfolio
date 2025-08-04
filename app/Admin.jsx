import { View, Text, TextInput, Pressable, Button, Image, ScrollView, Alert } from 'react-native'
import { useState, useEffect } from 'react'
import { getDocs, collection, doc, updateDoc, query, where, deleteDoc} from 'firebase/firestore'
import { useRouter } from 'expo-router'
import { db, storage } from './firebase-config'
import { ref, getDownloadURL } from 'firebase/storage'



function Admin(){

    const router = useRouter();

    // Variables for blog content
    const [title, setTitle] = useState('');
    const [summary, setSummary] = useState('');
    const [content, setContent] = useState('');

    // Variable for modifying the blog title without changing the query title
    const [modTitle, setModTitle] = useState('');

     // Variables for storing blogs from Firebase
    const [blogList, setBlogList] = useState([]);
    const blogCollectionRef = collection(db, 'blogs');

    //Variables for storing file url from Firebase
    const [fileUrl, setFileUrl] = useState(null);

    // Variables for controlling visibility of items
    const [visibility, setVisibility] = useState('hidden');

    function toggleVisibility(){
        if (visibility === 'hidden') {
            setVisibility('block')
        } else {
            setVisibility('hidden')
        }
    }

    async function updateDocument(){
        try {
            const blogQuery = query(collection(db, 'blogs'), where('title', '==', title));
    const querySnapshot = await getDocs(blogQuery);

    if (querySnapshot.empty) {
      alert('No document found with that title');
      return;
    }

    // Assuming titles are unique, get the first matching doc
    const docRef = doc(db, 'blogs', querySnapshot.docs[0].id);

    await updateDoc(docRef, {
      title,
      summary,
      content
    });

    alert('Successfully updated document.');
    await getBlogs();
  
        } catch (error) {
    alert(error.message);
  }
 };

 async function deleteDocument(blogTitle){
        try {
            const blogQuery = query(collection(db, 'blogs'), where('title', '==', blogTitle));
            const querySnapshot = await getDocs(blogQuery);

            if (querySnapshot.empty) {
                alert('No document found with that title');
                return;
            }

            const docRef = doc(db, 'blogs', querySnapshot.docs[0].id);

            await deleteDoc(docRef);

            alert('Successfully deleted the document');
            await getBlogs();
        } catch (error) {
            alert(error.message);
        }
    }

    const getBlogs = async () => {
            const data = await getDocs(blogCollectionRef);
            setBlogList(data.docs.map((doc) => ({...doc.data(), id: doc.id})));
        }

      const getFile = async () => {
        try {
           // const path = 'images/Getting Started.mp4';
            const fileRef = ref(storage, 'images/day1programmer logo.png');
            const url = await getDownloadURL(fileRef);
            setFileUrl(url);
      } catch (error) {
                console.error('Failed to load Image:', error.message);
                alert('Failed to load Image:', error.message);
            }                 
    }

    useEffect(() => {
        getBlogs();
        getFile();
    }, []);

    return(
        <>
        <ScrollView>
        <View>
            <View className='flex-row justify-end mt-[10px] mb-[50px]'>
                <Pressable 
                onPress={() => router.replace('/CreateBlog')}
                className='border-b-[2px] mr-[10px]'>
                    <Text>Create Blog</Text>
                </Pressable>
                <Pressable 
                onPress={() => router.replace('/UploadImage')}
                className='border-b-[2px] mr-[10px]'>
                    <Text>Upload Image</Text>
                </Pressable>
            </View>
            <View>
                {fileUrl && (
                    <Image source={{ uri: fileUrl }} 
                    style={{ width: 200, height: 200, marginLeft: 'auto', marginRight: 'auto', marginBottom: 50 }} />
                )}
            </View>
            <View>
                <Text>Here are some{'\n'}web development topics{'\n'}that I find interesting</Text>
                   {blogList.map((blog) => {
                    
                    return(
                        <View className='pb-[50px]'>
                            <View className='mt-[10px] mb-[5px] flex-row justify-between rounded-[10px] p-[5px] bg-grey-900'>
                                <Pressable
                                onPress={() => {
                                      Alert.alert(
                                            'Confirm Delete',
                                            'Are you sure you want to delete this blog?',
                                            [
                                               {
                                                 text: 'Cancel',
                                                 style: 'cancel',
                                                },
                                                {
                                                 text: 'Delete',
                                                style: 'destructive',
                                                onPress: () => deleteDocument(blog.title),
                                                     },
                                             ],
                                                  { cancelable: true }
                                            );
                                }}
                                className='ml-[15px] p-[10px] rounded-[10px] bg-red-100'>
                                    <Text className='text-red-800'>Delete</Text>
                                    </Pressable>
                                    <Pressable 
                                    onPress={() => {
                                    setTitle(blog.title); 
                                    setModTitle(blog.title);
                                    setSummary(blog.summary); 
                                    setContent(blog.content); 
                                    toggleVisibility();
                                console.log(visibility)}} 
                                    className='mr-[15px] p-[10px] rounded-[10px] bg-green-100'>
                                        <Text className='text-green-800'>Update</Text>
                                    </Pressable>
                            </View>
                            <View>
                    <Pressable
                    onPress={async () => {
                        await AsyncStorage.setItem('title', blog.title);
                        router.replace('/BlogPage')
                        
                    }}
                    className='bg-black min-w-[350px] flex-col rounded-[10px] mr-auto ml-auto'
                    >
                        <Text className='text-white text-center mt-[30px]'>{blog.title}</Text>
                        <Text className='text-white text-center pt-[50px] pb-[50px]'>{blog.summary}</Text>
                    </Pressable>
                          </View>
                    </View>
                    )
                })}
            </View>
            <View className={`flex-col min-h-screen bg-white items-center justify-center ${visibility} absolute inset-0`}>
                               <View className='flex-col items-center bg-black rounded-[10px] min-h-[500px] mr-[50px] ml-[50px] pl-[50px] pr-[50px]'>
                                   <Text className='text-white mt-[60px]'>Create your blog</Text>
                                   <TextInput
                                   value={modTitle}
                                   onChangeText={setModTitle}
                                   className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px] '/>
                                   <TextInput
                                   value={summary}
                                   onChangeText={setSummary}
                                   className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px]'/>
                                   <TextInput
                                   value={content}
                                   onChangeText={setContent}
                                   className='border-b-[2px] text-white border-white min-w-[200px] mt-[45px] mb-[50px]'/>
                                   <Pressable 
                                   onPress={() => {updateDocument(); toggleVisibility();}}
                                   className='mt-[50px] rounded-[10px] min-w-[200px] bg-yellow-700 pt-[15px] pb-[15px]'>
                                    <Text className='text-white text-center'>Update Blog</Text>
                                   </Pressable>
                                   <Pressable
                                   onPress={() => {toggleVisibility()}}
                                   className='mt-[50px] rounded-[10px] bg-red-700 min-w-[200px] pt-[15px] pb-[15px] mb-[50px]'>
                                    <Text className='text-white text-center'>Cancel Update Blog</Text>
                                   </Pressable>
                               </View>
                           </View>
        </View>
        </ScrollView>
        </>
    )
}

export default Admin