import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function Skills() {
  const categories = [
    {
      title: 'Programming Languages 💻',
      skills: ['C', 'C++', 'C#', 'JavaScript', 'TypeScript'],
    },
    {
      title: 'Web Development 🌐',
      skills: [
        'HTML5',
        'CSS3',
        'React',
        'Node.js',
        'Express.js',
        'Tailwind CSS',
        'Bootstrap',
      ],
    },
    {
      title: 'Mobile Development 📱',
      skills: [
        'React Native',
        'Flutter',
        'Dart',
        'Firebase',
      ],
    },
    {
      title: 'Databases 🗄️',
      skills: [
        'MongoDB',
        'PostgreSQL',
        'Supabase',
        'SQL',
      ],
    },
    {
      title: 'Game Development 🎮',
      skills: [
        'Unity',
        'Game Design',
        'C#',
      ],
    },
    {
      title: 'Tools & Platforms ⚙️',
      skills: [
        'Git',
        'GitHub',
        'Vercel',
        'REST APIs',
        'Cursor AI',
      ],
    },
    {
      title: 'Development Tools 🛠️',
      skills: [
        'VS Code',
        'IntelliJ IDEA',
        'Sublime Text',
      ],
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Skills 💻
      </Text>

      {categories.map((category, index) => (
        <View key={index} style={styles.categoryCard}>

          <Text style={styles.categoryTitle}>
            {category.title}
          </Text>

          <View style={styles.skillsContainer}>
            {category.skills.map((skill, i) => (
              <View key={i} style={styles.skill}>
                <Text style={styles.skillText}>
                  {skill}
                </Text>
              </View>
            ))}
          </View>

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
  },

  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  categoryCard: {
    backgroundColor: '#0f172a',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },

  categoryTitle: {
    color: '#06bed6',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  skill: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#06bed6',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },

  skillText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

});