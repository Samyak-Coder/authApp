import React, {useState, useEffect} from 'react';
import { 
    View, 
    StyleSheet,
    Text,
    Button
} from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { deleteUser, getUser } from '@/store';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import AvatarRing from '@/avatar';

export default function HomeScreen() {
  const [user, setUser] = useState<any>(null)
    const router = useRouter()
    useEffect(()=>{
      fetchUser()
    },[])
    const fetchUser = async ()=>{
      const user1 = await getUser()
      if(user1){
        const json = JSON.parse(user1)
        console.log("json ",json)
        setUser(json)
      }
      
    }

    const handleLogOut = async()=>{
        try{
            await GoogleSignin.signOut();
            deleteUser()
            router.replace('/')
            console.log("Signed Out");

        } catch(error){
            console.log("sing out error:  ", error)
        }
    }

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.headingTxt}>Home Screen</Text>
      </View>
      <Image 
        source={require("../../hiImg.png")}
        style={{height: 50, width: 200, top:-10}}
      />
      {user?(
        <View style={styles.content}>
        <AvatarRing link={user.photo} />
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.name}>{user.name}</Text>
        </View>
      ):(
        <View>
          <Text>Tf</Text>
        </View>
      )
      
      }
      
      <Button 
        title="Log out"
        onPress={handleLogOut}
      />
    </View> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111416'
  },
  image: {
  width: 100,
  height: 100,
  borderRadius: 50,
},
  heading:{
    position: 'absolute',
    top: 40,
  },
  headingTxt:{
    color: 'white',
    fontSize: 30,
  },
  name:{
    color: 'white',
    fontSize: 20,
    padding: 20 
  },
  email:{
    color: 'white',
    fontSize: 15,
    padding: 10
  },
  content:{
    alignItems: 'center'
  }
});
 