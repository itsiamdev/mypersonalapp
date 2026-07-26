import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';

export default function Blog({ navigation }) {

  const articles = [
    {
      title: 'How I Built My First React Native App 📱',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766',
      description:
        'My journey learning React Native, creating mobile applications, and exploring modern app development.',
      content: `
My journey learning React Native started with curiosity about mobile development.

I learned how to create reusable components, manage navigation and build responsive mobile interfaces.

Technologies used:
• React Native
• JavaScript
• Expo
• Firebase

Challenges:
Understanding mobile architecture and creating a smooth user experience.

Conclusion:
Every project is a step forward in becoming a better developer 🚀
      `,
    },

    {
      title: 'Building My Resume Builder with React 🚀',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4',
      description:
        'How I created a professional resume builder using React and Unlayer Elements.',
      content: `
Building a Resume Builder was my first project using React Elements.

The goal was to create a tool where users can easily customize and generate professional CVs.

Technologies used:
• React
• Unlayer Elements
• JavaScript
• Vercel

What I learned:
• Component based architecture
• Creating reusable UI elements
• Improving user experience

This project helped me understand how real products are built.
      `,
    },


    {
      title: 'My Roadmap to Become a Full Stack Developer 💻',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
      description:
        'The technologies and projects that help me grow as a software developer.',
      content: `
Becoming a Full Stack Developer requires continuous learning.

My current roadmap includes:

Frontend:
• React
• React Native
• Flutter

Backend:
• Node.js
• Express
• Databases

Other skills:
• Git
• APIs
• Cloud technologies

The best way to improve is by building real projects.
      `,
    },


    {
      title: 'Learning Game Development with Unity 🎮',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420',
      description:
        'My experience exploring Unity and creating interactive games.',
      content: `
Game development combines programming, creativity and problem solving.

I started learning:
• Unity
• C#
• Game mechanics
• 3D environments

Creating games helped me improve my programming logic and creativity.
      `,
    },


    {
      title: 'Why I Love Building Projects 🚀',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
      description:
        'Why practical projects are the best way to improve programming skills.',
      content: `
Projects are the best way to transform knowledge into experience.

Every application teaches something new:
• Problem solving
• Debugging
• Architecture
• User experience

Building consistently is the fastest way to become a better developer.
      `,
    },

  ];


  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Blog 📝
      </Text>


      {articles.map((article, index) => (

        <View 
          key={index}
          style={styles.card}
        >

          <Image
            source={{
              uri: article.image
            }}
            style={styles.image}
          />


          <Text style={styles.cardTitle}>
            {article.title}
          </Text>


          <Text style={styles.cardText}>
            {article.description}
          </Text>


          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate('Article', {
                title: article.title,
                content: article.content,
              })
            }
          >

            <Text style={styles.buttonText}>
              Read Article →
            </Text>

          </TouchableOpacity>


        </View>

      ))}


    </ScrollView>
  );
}



const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: '#020617',
    padding: 20,
    alignItems: 'center',
  },


  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },


  card: {
    backgroundColor: '#0f172a',
    width: '100%',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },


  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 15,
  },


  cardTitle: {
    color: '#06bed6',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },


  cardText: {
    color: '#94a3b8',
    fontSize: 15,
    lineHeight: 22,
  },


  button: {
    backgroundColor: '#06bed6',
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },


  buttonText: {
    color: '#020617',
    fontWeight: 'bold',
    fontSize: 15,
  },

});