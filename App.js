import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ScrollView, 
  StatusBar 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />

      {/* HEADER SECTION */}
      <View style={styles.header}>
        {/* Local Image */}
        <Image 
          source={require('./assets/profile.png')} 
          style={styles.profileImage} 
        />
        <Text style={styles.name}>Maria Santos</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY SECTION (Scrollable) */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bioText}>
          Hi! I am a second-year IT student who loves building mobile apps and learning new tools. 
          I enjoy solving problems and creating user-friendly interfaces. In my free time, I explore 
          new frameworks like React Native and Expo. I also like to play video games and read books.
          This text is intentionally long so that you can test the ScrollView functionality!
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        <Text style={styles.hobbyText}>• Reading</Text>
        <Text style={styles.hobbyText}>• Gaming</Text>
        <Text style={styles.hobbyText}>• Basketball</Text>
        <Text style={styles.hobbyText}>• Cooking</Text>

        <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
        {/* Online Image */}
        <Image 
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
          style={styles.onlineImage} 
        />
      </ScrollView>

      {/* FOOTER SECTION */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Maria Santos</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  course: {
    fontSize: 14,
    color: '#bdc3c7',
    marginTop: 5,
  },
  body: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  bodyContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 15,
    marginBottom: 10,
  },
  bioText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  hobbyText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  onlineImage: {
    width: 150,
    height: 150,
    borderRadius: 10,
    marginTop: 10,
  },
  footer: {
    backgroundColor: '#2c3e50',
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    color: '#fff',
    fontSize: 12,
  },
});