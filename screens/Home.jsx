import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require('../assets/profile.png')}
        style={styles.profileImage}
      />

      <Text style={styles.title}>Hi, I am</Text>

      <Text style={styles.name}>Ioniță Aurel Mihai</Text>

      <Text style={styles.username}>@itsiamdev</Text>

      <Text style={styles.description}>
        Full Stack & Mobile Developer 🚀{'\n'}I build modern, scalable apps
        using React Native, Flutter, and web technologies.{'\n\n'}
        Focused on creating impactful projects, improving every day, and growing
        into a top developer.{'\n\n'}
        From idea to product — I design, develop, and deliver. 💻
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#020617',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },
  name: {
    color: '#06bed6',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
  },
  username: {
    color: '#06bed6',
    fontSize: 18,
    marginTop: 5,
  },
  description: {
    color: '#94a3b8',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 20,
  },
});
