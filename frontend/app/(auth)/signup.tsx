import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, ToastAndroid } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import axios from "axios"


const Signup = () => {
  const [uemail, setuseremail] = useState('');
  const [upassword, setuserpassword] = useState('');
  const [loading, setloading] = useState(false);
  const router = useRouter();

  const handleSignup = async () => {

    if (!uemail || !upassword) {
      Alert.alert("🚨🚨🚨🚨🚨🚨🚨", "Fill all the details correctly");
    } else {
      setloading(true)
      const data = {
        email: uemail.trim(),
        password: upassword.trim(),
      }
      try {
        console.log("signup started")
        const res = await axios.post("http://172.21.202.205:3000/api/users/signup", data);
        console.log(res.data);
        console.log("✅ Signup success:", res.data);
        Alert.alert("Success", "Account created successfully!");
        router.replace("/login")
        setloading(false)
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 400) {
          ToastAndroid.show("Something went wrong", ToastAndroid.SHORT);
        }
        console.log("error in sign up :-", error)
      }

    }
  }

  return (
    <View style={styles.container}>

      {/* Title */}
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Sign up to get started!</Text>

      {/* Input Fields */}
      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#999"

      />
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
        secureTextEntry
        value={upassword}
        onChangeText={(value) => setuserpassword(value)}
      />

      {/* Sign Up Button */}
      <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
        {loading === true ? (
          <ActivityIndicator size={'large'} color={"#fff"} />
        ) : (
          <Text style={styles.signupButtonText}>Sign In</Text>
        )}
      </TouchableOpacity>

      {/* OR Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      {/* Google Sign Up Button */}
      <TouchableOpacity style={styles.googleButton}>
        <Image
          source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Google_%22G%22_Logo.svg' }}
          style={styles.googleLogo}
        />
        <Text style={styles.googleText}>Sign up with Google</Text>
      </TouchableOpacity>

      {/* Footer */}
      <TouchableOpacity onPress={() => router.push('/login')}>
        <Text style={styles.footerText}>
          Already have an account? <Text style={styles.loginText}>Log In</Text>
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default Signup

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
  signupButton: {
    width: '100%',
    backgroundColor: '#4F46E5',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  signupButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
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
  loginText: {
    color: '#4F46E5',
    fontWeight: '600',
  },
})


