import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { getUser } from "@/store";



export default function RootLayout() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(()=>{
    checkUser()
  }, []);

  useEffect(()=>{
    console.log("user: layout: ", user)
  },[user])

  const checkUser = async()=>{
    const cachedUser = await getUser();

    if(cachedUser){
      setUser(cachedUser);
      router.replace('/homeScreen')
    } else{
      setUser(null)
      router.replace('/')
    }

  }
  return (
    
    <Stack screenOptions={{ headerShown: false }}>  
        <Stack.Screen name="index"  />
        <Stack.Screen name="homeScreen"  />
    </Stack>

  );

}