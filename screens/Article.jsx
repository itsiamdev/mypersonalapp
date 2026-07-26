import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function Article({ route }) {

  const { title, content } = route.params;

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.content}>
        {content}
      </Text>

    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#020617',
    padding:20,
  },

  title:{
    color:'#06bed6',
    fontSize:26,
    fontWeight:'bold',
    marginBottom:20,
  },

  content:{
    color:'#94a3b8',
    fontSize:16,
    lineHeight:25,
  }
});