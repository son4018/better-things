import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Link } from 'expo-router';
import * as Font from 'expo-font';
import { Asset } from 'expo-asset';

import Friend from '../assets/images/friends.png'

const Landingpage = () => {
  const [assetsLoaded, setAssetsLoaded] = useState(false);

  useEffect(() => {
    const loadAssets = async () => {
      const fontPromise = Font.loadAsync({
        'MochiyPopOne': require('../assets/fonts/MochiyPopOne-Regular.ttf'),
        'PoppinsRegular': require('../assets/fonts/Poppins-Regular.ttf')
      });
      
      const imagePromise = Asset.fromModule(Friend).downloadAsync();

      await Promise.all([fontPromise, imagePromise]);
      setAssetsLoaded(true);
    };
    loadAssets();
  },[]);

  if (!assetsLoaded) {
    return <Text>...</Text>
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bucket List</Text>

      <Image source={Friend} style={styles.img}/>

      <Link href="/login" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.text} selectable={false}>Start</Text>
        </TouchableOpacity>
      </Link>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  title: {
    fontSize: 40,
    fontFamily: 'MochiyPopOne',
    color: '#333333'
  },
  text: {
    fontSize: 24,
    fontFamily: 'PoppinsRegular',
    color: '#333333',

  },
  button: {
    padding: 15,
    borderRadius: 99,
    width: 200,
    backgroundColor: '#F28CA0',
    alignItems: 'center',
  },
  img: {
    resizeMode: 'contain',
    height: 300,
    width: 300,
    marginVertical: 80
  }
});

export default Landingpage;