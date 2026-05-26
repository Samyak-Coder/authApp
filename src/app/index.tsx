import React, { useState } from 'react';
import { View, StyleSheet, Text,  TouchableOpacity, Alert, ImageBackground, TextInput } from 'react-native';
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
import { Image } from 'expo-image';
import Svg, {Path} from 'react-native-svg'
import { LinearGradient } from 'expo-linear-gradient';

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

  const MyIcon = ({ size = 24, color = "black" }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="../../profile.svg" fill={color} />
  </Svg>
);

  return (

    <View style={styles.container}>
      <ImageBackground 
        source={require('../../gridlines.png')}
        style={StyleSheet.absoluteFill}
        imageStyle={{
          tintColor: '#4ea6ff',
    }}
      />
      <Image 
        source={require('../../apoggeeLogo.png')}
        style={styles.image}
      />
      <View style={styles.loginCont}>
        <Text style={styles.headingTxt} >Login</Text>
        <Text style={styles.headingTxtLight} >Please sign in to continue.</Text>

        <View style={{paddingVertical: 10}}>
          <TextInput 
            placeholder='Username'
            placeholderTextColor={'white'}
            style={styles.txtInput}
          />
          <View style={{padding: 10}} />
          <TextInput 
            placeholder='Password'
            placeholderTextColor={'white'}
            style={styles.txtInput}
          />
        </View>
      </View>
      <View style={{marginBottom: 20}}>
        <TouchableOpacity
          style={[styles.signBtn, {backgroundColor: '#063077'}]}
          onPress = {handleGoogleSignIn}  
        >
          <View style={{flexDirection: 'row'}} >
            <Text style={{color: 'white', fontSize: 17, fontWeight: 500}} >Login</Text>
          </View>
        </TouchableOpacity>
        </View>

      <Text style={styles.orTxt} >OR</Text>

      <View style={{marginTop: 20}}>
        <TouchableOpacity
          style={styles.signBtn}
          onPress = {handleGoogleSignIn}
        >
          <View style={{flexDirection: 'row'}} >
            <Image 
              source={require('../../googleIcon.svg')}
              style={{width: 22, height: 22, marginRight: 10}}
            />
            <Text style={{color: 'white'}} >Sign In with Google</Text>
          </View>
        </TouchableOpacity>
        </View>
    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 130,
    alignItems: "center",
    backgroundColor: '#0B0B0B',
  },
  headingTxt:{
    color: 'white',
    fontSize: 30,
    fontWeight: 600   
  },
  headingTxtLight:{
    color: 'white',
    fontSize: 18,
    fontWeight: 200,
    paddingVertical: 10
  },
  image: {
  width: "100%",
  height: 150,
  },
  loginCont:{
    display: 'flex',
    padding: 50,
    marginRight: 'auto',
    width: "100%"
  },
  txtInput:{
    minHeight: 60,
    borderWidth: 3,       
    borderColor: '#1a1f2e',  
    borderRadius: 5,      
    paddingHorizontal: 10,
  },
  orTxt:{
    color: 'white', 
    fontSize: 25,

  },
  signBtn:{
    width: 230,
    padding: 15,
    justifyContent: 'center',
    alignItems:'center',
    backgroundColor: "#373737",
    borderRadius: 5,
  }
});
