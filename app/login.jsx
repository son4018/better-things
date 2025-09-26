import { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Keyboard, TouchableWithoutFeedback, Alert} from 'react-native';
import { Link, useRouter } from 'expo-router';
import * as Font from 'expo-font';

// Import Firebase functions
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';

const Login = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (email && password) {
      setLoading(true);
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log('User signed in:', userCredential.user);
        router.replace('/homepage');
      } catch (error) {
        console.error('Login error:', error);
        // Better error messages
        let errorMessage = 'An error occurred during login';
        if (error.code === 'auth/user-not-found') {
          errorMessage = 'No account found with this email';
        } else if (error.code === 'auth/wrong-password') {
          errorMessage = 'Incorrect password';
        } else if (error.code === 'auth/invalid-email') {
          errorMessage = 'Invalid email format';
        } else if (error.code === 'auth/too-many-requests') {
          errorMessage = 'Too many failed attempts. Try again later';
        }
        Alert.alert('Login Error', errorMessage);
      } finally {
        setLoading(false);
      }
    } else {
      Alert.alert('Error', 'Please fill in all the fields');
    }
  };

  useEffect(() => {
    const loadFonts = async () => {
      await Font.loadAsync({ 
        'MochiyPopOne': require('../assets/fonts/MochiyPopOne-Regular.ttf'), 
        'PoppinsRegular': require('../assets/fonts/Poppins-Regular.ttf')
      }); 
      setFontsLoaded(true); 
    }; 
    loadFonts(); 
  }, []); 

  if (!fontsLoaded) {
    return <Text>Loading fonts...</Text>;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <View style={styles.loginContainer}>
          <Text style={{ 
            alignSelf: 'center', 
            fontSize: 32, 
            fontWeight: '700', 
            marginBottom: 30,    
            fontFamily: 'MochiyPopOne' 
          }}>
            Log In
          </Text>

          <Text style={styles.loginLabel}>Email</Text>
          <TextInput 
            style={styles.loginInput}
            value={email}
            onChangeText={setEmail}
            autoCapitalize='none'
            keyboardType='email-address'
            editable={!loading}
          />

          <Text style={styles.loginLabel}>Password</Text>
          <TextInput 
            style={styles.loginInput} 
            value={password}
            onChangeText={setPassword}
            autoCapitalize='none'
            secureTextEntry
            editable={!loading}
          />

          <TouchableOpacity 
            style={[styles.loginButton, loading && styles.loginButtonDisabled]} 
            onPress={handleLogin}
            disabled={loading}
            accessible={true}
            accessibilityLabel="Log in button"
          >
            <Text style={styles.loginText}>
              {loading ? 'Logging In...' : 'Log In'}
            </Text>
          </TouchableOpacity>

          <View style={styles.signContainer}>
            <Text style={styles.accText}>Don't have an account?</Text>
            <Link href="/signup" asChild>
              <TouchableOpacity>
                <Text style={styles.signText} selectable={false}>Sign Up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA'
  },
  loginContainer: {
    backgroundColor: '#FFFFFF',
    width: '80%',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  loginLabel: {
    alignSelf: 'flex-start',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 10,
    fontFamily: 'PoppinsRegular'
  },
  loginInput: {
    backgroundColor: '#f3f3f3',
    fontSize: 16,
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
    fontFamily: 'PoppinsRegular'
  },
  loginButton: {
    backgroundColor: '#F28CA0',
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 40,
  },
  loginButtonDisabled: {
    backgroundColor: '#F28CA080', // Semi-transparent when loading
  },
  loginText: {
    fontSize: 18,
    fontWeight: '400',
    fontFamily: 'PoppinsRegular',
    color: '#000'
  },
  signContainer: { // Fixed typo from signCointainer
    flexDirection: 'row',
    gap: 6,
    alignSelf: 'center',
    padding: 15,
    marginTop: 20,
  },
  signText: {
    color: 'blue',
    fontFamily: 'PoppinsRegular',
  },
  accText: {
    fontFamily: 'PoppinsRegular'
  }
});

export default Login;