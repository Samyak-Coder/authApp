import * as SecureStore from 'expo-secure-store';

export async function setUser(key){
    try{
        await SecureStore.setItemAsync('user', JSON.stringify(key));
    } catch(error){
        console.log("setUser error: ",error)
    }
}

export  async function getUser() {
    const user = await SecureStore.getItemAsync('user');
    if(user){
        return user;
    } else{
        return null;
    }
}`q`

export async function deleteUser() {
    try{
        await SecureStore.deleteItemAsync('user');
    } catch(error){
        console.log("detel user errro:  " ,error)
    }
}