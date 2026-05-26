import React, { useState } from 'react';
import { View, StyleSheet, Text,  TouchableOpacity, Alert } from 'react-native';
import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {setUser} from '../store'
GoogleSignin.configure({
  webClientId: "415778439776-n7rftgeq9p90pfill45psdojpodhqhld.apps.googleusercontent.com",
  offlineAccess: true,
});
import {useRouter} from 'expo-router'


export default function App() {
  const router = useRouter()
  const handleGoogleSignIn = async() => {
    try{

      await GoogleSignin.hasPlayServices();
        const response = await GoogleSignin.signIn();

        if(isSuccessResponse(response)){

         await setUser(response.data.user)
         router.replace('/homeScreen')

        } else{
          console.log("Sign in was canceled")
        }

    } catch(error){

        if(isErrorWithCode(error)){
          switch (error.code) {
          case statusCodes.IN_PROGRESS:
            Alert.alert("operation (eg. sign in) already in progress")
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            Alert.alert("Android only, play services not available or outdated")
            break;
          default:
            Alert.alert("Sign In error")
        }
        }

  }
}

  return (

    <View style={styles.container}>
      <Text>Hello this is Index</Text>
      <TouchableOpacity
        style={{width: 212, height: 48, alignItems:'center'}}
        onPress = {handleGoogleSignIn}
      >
        <Text>Sign In with Google</Text>
      </TouchableOpacity>
    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: "center"
  },
});
