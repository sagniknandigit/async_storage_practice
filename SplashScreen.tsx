import { StyleSheet, Text, View,Image } from 'react-native'
import React,{useState,useEffect} from 'react'
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  const navigation=useNavigation();
  useEffect(()=>{
    setTimeout(()=>{
      navigation.replace('LoginPage');
    },3000);
  },[]);

  return (
    <View style={styles.container}>
      <Image source={require('./assets/image.png')} style={styles.image}></Image>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  image:{
    width:200,
    height:200,
  },
})