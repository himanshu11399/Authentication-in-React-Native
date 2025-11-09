import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router';
import axios from 'axios';
import { ToastAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


const login = () => {
  const router = useRouter();
  const [uemail, setuseremail] = useState('');
  const [upassword, setuserpassword] = useState('');
  const [loading, setloading] = useState(false);

  const handleSignIn = async () => {

    if (!uemail || !upassword) {
      Alert.alert("🚨🚨🚨🚨🚨🚨🚨", "Fill all the details correctly");
    } else {
      try {
        setloading(true);
        const data = {
          email: uemail.trim(),
          password: upassword.trim()
        }
        console.log("SignIn started");
        const res = await axios.post("http://172.21.202.205:3000/api/users/signin", data);

        const token = res.data?.data?.token;
        await AsyncStorage.setItem("email", uemail);
        await AsyncStorage.setItem("authtoken", token);
        const storetoken = await AsyncStorage.getItem("authtoken");
        console.log("Token Saved :- ", storetoken);
        router.replace('/home')

      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 400) {
          ToastAndroid.show("Something went wrong", ToastAndroid.SHORT);
        }
        console.log("Error in Sign In :- ", error);
      } finally {
        setloading(false);
      }
    }
  }
  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      {/* Input Fields */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        keyboardType="email-address"
        value={uemail}
        onChangeText={(value) => setuseremail(value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        // secureTextEntry
        value={upassword}
        onChangeText={(value) => setuserpassword(value)}
      />

      {/* Sign In Button */}
      <TouchableOpacity style={styles.signinButton} onPress={handleSignIn}>
        {loading === true ? (
          <ActivityIndicator size={'large'} color={"#fff"} />
        ) : (
          <Text style={styles.signinButtonText}>Sign In</Text>
        )}

      </TouchableOpacity>

      {/* Forgot Password */}
      <TouchableOpacity>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* OR Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      {/* Google Sign-In Button */}
      <TouchableOpacity style={styles.googleButton} >
        <Image
          source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Google_%22G%22_Logo.svg' }}
          style={styles.googleLogo}
        />
        <Text style={styles.googleText}>Sign in with Google</Text>
      </TouchableOpacity>

      {/* Footer */}
      <TouchableOpacity onPress={() => router.push('./signup')}>
        <Text style={styles.footerText}>
          Don’t have an account? <Text style={styles.signupText}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fd',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  signinButton: {
    width: '100%',
    backgroundColor: '#4F46E5',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  signinButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  forgotText: {
    color: '#4F46E5',
    marginTop: 15,
    fontWeight: '500',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
    width: '100%',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },
  orText: {
    marginHorizontal: 10,
    color: '#999',
    fontSize: 14,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    width: '100%',
    justifyContent: 'center',
  },
  googleLogo: {
    width: 22,
    height: 22,
    marginRight: 10,
  },
  googleText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
  footerText: {
    marginTop: 25,
    color: '#555',
    fontSize: 14,
  },
  signupText: {
    color: '#4F46E5',
    fontWeight: '600',
  },
})
