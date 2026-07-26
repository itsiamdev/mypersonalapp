import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CertificationsScreen() {
  const certifications = [
    {
      title: 'React Native Developer',
      issuer: 'Meta',
      year: '2026',
      icon: 'phone-portrait-outline',
    },
    {
      title: 'JavaScript Algorithms and Data Structures',
      issuer: 'freeCodeCamp',
      year: '2026',
      icon: 'code-slash-outline',
    },
    {
      title: 'Flutter & Dart Development',
      issuer: 'Udemy',
      year: '2025',
      icon: 'logo-google',
    },
    {
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      year: '2025',
      icon: 'globe-outline',
    },
    {
      title: 'Front End Development Libraries',
      issuer: 'freeCodeCamp',
      year: '2026',
      icon: 'layers-outline',
    },
    {
      title: 'React Developer Certification',
      issuer: 'Meta',
      year: '2026',
      icon: 'logo-react',
    },
    {
      title: 'Python Programming',
      issuer: 'Cisco Networking Academy',
      year: '2025',
      icon: 'logo-python',
    },
    {
      title: 'Database Fundamentals',
      issuer: 'Oracle Academy',
      year: '2026',
      icon: 'server-outline',
    },
    {
      title: 'SQL Fundamentals',
      issuer: 'SoloLearn',
      year: '2025',
      icon: 'analytics-outline',
    },
    {
      title: 'Git & GitHub Fundamentals',
      issuer: 'GitHub',
      year: '2025',
      icon: 'logo-github',
    },
    {
      title: 'Cloud Computing Fundamentals',
      issuer: 'AWS Academy',
      year: '2026',
      icon: 'cloud-outline',
    },
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      year: '2026',
      icon: 'hardware-chip-outline',
    },
    {
      title: 'C++ Programming',
      issuer: 'HackerRank',
      year: '2025',
      icon: 'terminal-outline',
    },
    {
      title: 'Unity Game Development',
      issuer: 'Unity Learn',
      year: '2026',
      icon: 'game-controller-outline',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Certifications</Text>

      <Text style={styles.subtitle}>
        Courses and certifications that validate my technical skills.
      </Text>

      {certifications.map((certificate, index) => (
        <TouchableOpacity key={index} style={styles.card} activeOpacity={0.8}>
          <View style={styles.iconContainer}>
            <Ionicons name={certificate.icon} size={32} color="#06bed6" />
          </View>

          <View style={styles.content}>
            <Text style={styles.name}>{certificate.title}</Text>

            <Text style={styles.issuer}>{certificate.issuer}</Text>

            <View style={styles.footer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{certificate.year}</Text>
              </View>

              <Text style={styles.viewText}>View Certificate →</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
  },

  subtitle: {
    color: '#94a3b8',
    fontSize: 15,
    marginBottom: 25,
    lineHeight: 22,
  },

  card: {
    backgroundColor: '#0f172a',

    borderWidth: 1,

    borderColor: '#1e293b',

    borderRadius: 20,

    padding: 20,

    marginBottom: 18,

    flexDirection: 'row',

    alignItems: 'center',

    shadowColor: '#000',

    shadowOpacity: 0.3,

    shadowRadius: 10,

    elevation: 5,
  },

  iconContainer: {
    width: 65,

    height: 65,

    borderRadius: 18,

    backgroundColor: '#083344',

    justifyContent: 'center',

    alignItems: 'center',

    marginRight: 15,
  },

  content: {
    flex: 1,
  },

  name: {
    color: '#ffffff',

    fontSize: 17,

    fontWeight: '700',

    marginBottom: 6,
  },

  issuer: {
    color: '#06bed6',

    fontSize: 15,

    marginBottom: 12,
  },

  footer: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',
  },

  badge: {
    backgroundColor: '#06bed6',

    paddingHorizontal: 12,

    paddingVertical: 5,

    borderRadius: 20,
  },

  badgeText: {
    color: '#020617',

    fontWeight: '700',

    fontSize: 13,
  },

  viewText: {
    color: '#94a3b8',

    fontSize: 12,
  },
});
