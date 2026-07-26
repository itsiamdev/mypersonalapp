import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView,
} from 'react-native';

export default function Contact() {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: '📸',
      url: 'https://www.instagram.com/itsiamdev/',
    },
    {
      name: 'X (Twitter)',
      icon: '𝕏',
      url: 'https://x.com/itsiamdev',
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://linkedin.com/',
    },
    {
      name: 'TikTok',
      icon: '🎵',
      url: 'https://www.tiktok.com/@itsiamdev',
    },
    {
      name: 'GitHub',
      icon: '💻',
      url: 'https://github.com/itsiamdev',
    },
    {
      name: 'YouTube',
      icon: '▶️',
      url: 'https://youtube.com/',
    },
    {
      name: 'Twitch',
      icon: '🎮',
      url: 'https://twitch.tv/',
    },
    {
      name: 'Spotify',
      icon: '🎧',
      url: 'https://spotify.com/',
    },
    {
      name: 'Stack Overflow',
      icon: '⚡',
      url: 'https://stackoverflow.com/',
    },
    {
      name: 'Dribbble',
      icon: '🎨',
      url: 'https://dribbble.com/',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Contact 📩</Text>

      <View style={styles.introCard}>
        <Text style={styles.introTitle}>Let's work together 🚀</Text>

        <Text style={styles.introText}>
          Want to collaborate, discuss a project, or simply follow my journey as
          a developer? Don't hesitate to reach out or follow me on my social
          media platforms. I'm always open to new ideas and exciting
          opportunities. 💻
        </Text>
      </View>

      <Text style={styles.subtitle}>Find me online 🌐</Text>

      {socialLinks.map((social, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={() => Linking.openURL(social.url)}>
          <Text style={styles.icon}>{social.icon}</Text>

          <Text style={styles.buttonText}>{social.name}</Text>
        </TouchableOpacity>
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
    marginBottom: 20,
  },

  introCard: {
    backgroundColor: '#0f172a',
    padding: 20,
    borderRadius: 18,
    marginBottom: 25,
  },

  introTitle: {
    color: '#06bed6',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  introText: {
    color: '#94a3b8',
    fontSize: 15,
    lineHeight: 23,
  },

  subtitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#06bed6',
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    fontSize: 22,
    marginRight: 15,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
