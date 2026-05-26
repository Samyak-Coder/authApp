import React from 'react';
import { 
    View, 
    StyleSheet,
    Text,
    Button
} from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { deleteUser } from '@/store';
import { useRouter } from 'expo-router';


export default function HomeScreen() {
    const router = useRouter()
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
      <Text>Home Screen</Text>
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
  },
});
