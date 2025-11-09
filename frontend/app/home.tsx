import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useRouter } from 'expo-router'

const home = () => {
  const router=useRouter();

  const handleLogout=async()=>{
    try {
      await AsyncStorage.removeItem('authtoken');
      await AsyncStorage.removeItem('email');
      console.log("Logout Sucessfull!!");
      router.replace('/')
    } catch (error) {
      Alert.alert("Logout Failed");
      console.log("Logout Failed!!");
    }
  }
  return (
    <SafeAreaView>
      <Text> Welcome home</Text>
      <TouchableOpacity onPress={handleLogout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default home

const styles = StyleSheet.create({})