// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View,Button } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useState } from 'react';

// export default function App() {
//   const [user,setUser]=useState('');

//   const setData=async()=>{
//     await AsyncStorage.setItem("name","Sagnik Nandi")
//   }

//   const getData=async()=>{
//     const data=await AsyncStorage.getItem("name");
//     setUser(data);
//   }

//   const removeData=async()=>{
//     await AsyncStorage.removeItem("name");
//     setUser('');
//   }
//   return (
//     <View style={styles.container}>
//       <Text>Async Storage {user}</Text>
//       <Button title='SetData' onPress={setData}></Button>
//       <Button title='GetData' onPress={getData}></Button>
//       <Button title='RemoveData' onPress={removeData}></Button>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

import { StyleSheet, Text, View } from 'react-native'
import React,{useEffect} from 'react'
import { NavigationContainer} from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './SplashScreen';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import HomeScreen from './HomeScreen';
import { initDB } from './database';

const App = () => {
  useEffect(() => {
    initDB();
  }, []);

  const Stack=createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='SplashScreen' screenOptions={{headerShown:false}}>
        <Stack.Screen name='SplashScreen' component={SplashScreen}></Stack.Screen>
        <Stack.Screen name='LoginPage' component={LoginScreen}></Stack.Screen>
        <Stack.Screen name='RegisterScreen' component={RegisterScreen}></Stack.Screen>
        <Stack.Screen name='HomeScreen' component={HomeScreen}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})
