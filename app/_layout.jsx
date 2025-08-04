import { Stack } from "expo-router";
import './globals.css'

export default function RootLayout() {
  return (
    <>
    <Stack>
      <Stack.Screen name='index' option={{ title: 'Index' }} />
      <Stack.Screen name='admin' option={{ title: 'Admin' }} />
      <Stack.Screen name='blogpage' option={{ title: 'BlogPage' }} />
      <Stack.Screen name='blogs' option={{ title: 'Blogs' }} />
      <Stack.Screen name='body' option={{ title: 'Body' }} />
      <Stack.Screen name='createblog' option={{ title: 'CreateBlog' }} />
      <Stack.Screen name='footer' option={{ title: 'Footer' }} />
      <Stack.Screen name='forgotpassword' option={{ title: 'ForgotPassword' }} />
      <Stack.Screen name='login' option={{ title: 'Login' }} />
      <Stack.Screen name='uploadimage' option={{ title: 'UploadImage' }} />
    </Stack>
    </>
  )
}
