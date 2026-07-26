import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity,
  Linking
} from 'react-native';

export default function Projects() {

  const openLink = (url) => {
    Linking.openURL(url);
  };

  const projects = [
    {
      title: 'Resume Builder 🚀',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4',
      description:
        'CV builder using Unlayer Elements and React. Create, customize and generate professional resumes.',
      demo: 'https://elements-resume-builder.vercel.app/',
      github: 'https://github.com/itsiamdev/elements-resume-builder',
    },

    {
      title: 'Social Media App 🌐',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113',
      description:
        'Full-stack social media application inspired by Twitter/X. Built with React, TypeScript and modern UI.',
      demo: '#',
      github: 'https://github.com/itsiamdev',
    },

    {
      title: 'Portfolio Website 💻',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
      description:
        'Personal developer portfolio showcasing my projects, skills and experience.',
      demo: 'https://ionitaaurelmihai.vercel.app/',
      github: 'https://github.com/itsiamdev',
    },

    {
      title: 'Chat App 💬',
      image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624',
      description:
        'Realtime chat application using Firebase authentication and database.',
      demo: '#',
      github: 'https://github.com/itsiamdev',
    },
  ];


  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Projects 🚀
      </Text>


      {projects.map((project, index) => (

        <View key={index} style={styles.card}>

          <Image
            source={{ uri: project.image }}
            style={styles.image}
          />


          <Text style={styles.cardTitle}>
            {project.title}
          </Text>


          <Text style={styles.cardText}>
            {project.description}
          </Text>


          <View style={styles.buttons}>

            <TouchableOpacity
              style={styles.demoButton}
              onPress={() => openLink(project.demo)}
            >
              <Text style={styles.demoText}>
                Live Demo 🚀
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              style={styles.githubButton}
              onPress={() => openLink(project.github)}
            >
              <Text style={styles.githubText}>
                GitHub
              </Text>
            </TouchableOpacity>

          </View>


        </View>

      ))}


    </ScrollView>
  );
}


const styles = StyleSheet.create({

  container:{
    flexGrow:1,
    backgroundColor:'#020617',
    padding:20,
    alignItems:'center',
  },


  title:{
    color:'#fff',
    fontSize:32,
    fontWeight:'bold',
    marginBottom:20,
  },


  card:{
    backgroundColor:'#0f172a',
    width:'100%',
    padding:15,
    borderRadius:18,
    marginBottom:20,
  },


  image:{
    width:'100%',
    height:170,
    borderRadius:12,
    marginBottom:15,
  },


  cardTitle:{
    color:'#06bed6',
    fontSize:20,
    fontWeight:'bold',
    marginBottom:10,
  },


  cardText:{
    color:'#94a3b8',
    fontSize:15,
    lineHeight:22,
  },


  buttons:{
    flexDirection:'row',
    marginTop:15,
    gap:10,
  },


  demoButton:{
    flex:1,
    backgroundColor:'#06bed6',
    padding:12,
    borderRadius:10,
    alignItems:'center',
  },


  githubButton:{
    flex:1,
    backgroundColor:'#1e293b',
    padding:12,
    borderRadius:10,
    alignItems:'center',
  },


  demoText:{
    color:'#020617',
    fontWeight:'bold',
  },


  githubText:{
    color:'#fff',
    fontWeight:'bold',
  },

});