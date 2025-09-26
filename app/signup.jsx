import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Keyboard, TouchableWithoutFeedback, Alert } from 'react-native';
import { Link, useRouter } from 'expo-router';
import * as Font from 'expo-font';

// Import Firebase functions
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';

const Signup = () => {
    // State variables 
    const [fontsLoaded, setFontsLoaded] = useState(false);
    const [name, setName] = useState('');         
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');  
    const [loading, setLoading] = useState(false); 
    
    const router = useRouter(); 
    const handleSignup = async () => {
        if (!name || !email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long');
            return;
        }

        setLoading(true);

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            console.log('New user created:', userCredential.user);
            
            Alert.alert('Success', 'Account created successfully!');
            router.replace('/homepage');
            
        } catch (error) {
            console.error('Signup error:', error);
            
            let errorMessage = 'Failed to create account';
            
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'This email is already registered. Try logging in instead.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Please enter a valid email address';
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password is too weak. Please choose a stronger password.';
            }
            
            Alert.alert('Signup Failed', errorMessage);
        } finally {

            setLoading(false);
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
                <View style={styles.signupContainer}>
                    <Text style={{ 
                        alignSelf: 'center', 
                        fontSize: 32, 
                        fontWeight: '700', 
                        marginBottom: 30, 
                        fontFamily: 'MochiyPopOne'
                    }}>
                        Sign Up
                    </Text>

                    <Text style={styles.signupLabel}>Name</Text>
                    <TextInput 
                        style={styles.signupInput}
                        value={name}                    
                        onChangeText={setName}        
                        editable={!loading}         
                        placeholder="Enter your full name"
                    />

                    <Text style={styles.signupLabel}>Email</Text>
                    <TextInput 
                        style={styles.signupInput}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"    
                        autoCapitalize="none"           
                        editable={!loading}
                        placeholder="Enter your email"
                    />

                    <Text style={styles.signupLabel}>Password</Text>
                    <TextInput 
                        style={styles.signupInput} 
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry               
                        autoCapitalize="none"
                        editable={!loading}
                        placeholder="Enter your password"
                    />

                    <TouchableOpacity 
                        style={[
                            styles.signupButton, 
                            loading && styles.signupButtonDisabled  
                        ]} 
                        onPress={handleSignup}          
                        disabled={loading}              
                        accessible={true}
                    >
                        <Text style={styles.signupText}>
                            {loading ? 'Creating Account...' : 'Sign Up'}
                        </Text>
                    </TouchableOpacity>

                    <View style={styles.loginContainer}>
                        <Text style={styles.accText}>Already have an account?</Text>
                        <Link href='/login' asChild>
                            <TouchableOpacity>
                                <Text style={styles.loginText} selectable={false}>Log In</Text>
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
    signupContainer: {
        backgroundColor: '#FFFFFF',
        width: '80%',
        borderRadius: 12,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5
    },
    signupLabel: {
        alignSelf: 'flex-start',
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 10,
        fontFamily: 'PoppinsRegular'
    },
    signupInput: {
        backgroundColor: '#f3f3f3',
        fontSize: 16,
        padding: 10,
        borderRadius: 6,
        marginBottom: 15,
        fontFamily: 'PoppinsRegular'
    },
    signupButton: {
        backgroundColor: '#76B9E5',
        padding: 10,
        borderRadius: 15,
        alignItems: 'center',
        marginTop: 40
    },
    signupButtonDisabled: {
        backgroundColor: '#76B9E580', 
    },
    signupText: {
        fontSize: 18,
        fontWeight: '400',
        fontFamily: 'PoppinsRegular',
        color: '#000'
    },
    loginContainer: {
        flexDirection: 'row',
        gap: 6,
        alignSelf: 'center',
        padding: 15,
        marginTop: 20
    },
    loginText: {
        color: 'blue',
        fontFamily: 'PoppinsRegular',
    },
    accText: {
        fontFamily: 'PoppinsRegular'
    }
});

export default Signup;