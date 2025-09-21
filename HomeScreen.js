import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  StatusBar,
  Dimensions
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  const [language, setLanguage] = useState('EN');
  const [userName, setUserName] = useState('Rekha');

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'HI' : 'EN');
  };

  const navigateToDiscover = () => {
    navigation.navigate('Discover');
  };

  const navigateToCreate = () => {
    navigation.navigate('Create');
  };

  const navigateToCommunity = () => {
    navigation.navigate('Community');
  };

  const navigateToVoiceAssistant = () => {
    navigation.navigate('VoiceAssistant');
  };

  const navigateToProfile = () => {
    navigation.navigate('Profile');
  };

  const navigateToMessages = () => {
    navigation.navigate('Messages');
  };

  const content = {
    greeting: language === 'EN' ? 'Hello ' + userName + ' 👋' : 'नमस्ते ' + userName + ' 👋',
    discover: language === 'EN' ? 'Discover Influencers & Trends' : 'इन्फ्लुएंसर्स और ट्रेंड्स खोजें',
    discoverDesc: language === 'EN' ? 'Find the best influencers in your niche' : 'अपनी निच के सबसे अच्छे इन्फ्लुएंसर्स खोजें',
    create: language === 'EN' ? 'Create Instagram Post' : 'इंस्टाग्राम पोस्ट बनाएं',
    createDesc: language === 'EN' ? 'Design engaging content for your audience' : 'अपने दर्शकों के लिए आकर्षक सामग्री डिजाइन करें',
    community: language === 'EN' ? 'Community & Collabs' : 'कम्युनिटी और सहयोग',
    communityDesc: language === 'EN' ? 'Connect with fellow artisans' : 'साथी कारीगरों के साथ जुड़ें',
    voice: language === 'EN' ? 'Voice Assistant' : 'वॉयस असिस्टेंट',
    voiceDesc: language === 'EN' ? 'Get help with voice commands' : 'वॉयस कमांड के साथ मदद लें',
    discoverNav: language === 'EN' ? 'Discover' : 'खोजें',
    createNav: language === 'EN' ? 'Create' : 'बनाएं',
    communityNav: language === 'EN' ? 'Community' : 'कम्युनिटी',
    profileNav: language === 'EN' ? 'Profile' : 'प्रोफाइल',
    messages: language === 'EN' ? 'Messages' : 'संदेश'
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1571902943202-507ec2618a8d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80' }}
      style={styles.backgroundImage}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="transparent" translucent={true} />
        
        <View style={styles.topBar}>
          <Text style={styles.greeting}>{content.greeting}</Text>
          <View style={styles.topRightContainer}>
            <TouchableOpacity style={styles.messagesIcon} onPress={navigateToMessages}>
              <Text style={styles.messagesIconText}>💬</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.languageToggle} onPress={toggleLanguage}>
              <Text style={styles.languageText}>{language}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity style={styles.card} onPress={navigateToDiscover}>
            <View style={styles.cardContent}>
              <View style={[styles.iconContainer, styles.discoverIcon]}>
                <Text style={styles.icon}>🔍</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{content.discover}</Text>
                <Text style={styles.cardDesc}>{content.discoverDesc}</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={navigateToCreate}>
            <View style={styles.cardContent}>
              <View style={[styles.iconContainer, styles.createIcon]}>
                <Text style={styles.icon}>✍️</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{content.create}</Text>
                <Text style={styles.cardDesc}>{content.createDesc}</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={navigateToCommunity}>
            <View style={styles.cardContent}>
              <View style={[styles.iconContainer, styles.communityIcon]}>
                <Text style={styles.icon}>👥</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{content.community}</Text>
                <Text style={styles.cardDesc}>{content.communityDesc}</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={navigateToVoiceAssistant}>
            <View style={styles.cardContent}>
              <View style={[styles.iconContainer, styles.voiceIcon]}>
                <Text style={styles.icon}>🎙</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{content.voice}</Text>
                <Text style={styles.cardDesc}>{content.voiceDesc}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem} onPress={navigateToDiscover}>
            <Text style={styles.navIcon}>🔍</Text>
            <Text style={styles.navText}>{content.discoverNav}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={navigateToCreate}>
            <Text style={styles.navIcon}>✍️</Text>
            <Text style={styles.navText}>{content.createNav}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={navigateToCommunity}>
            <Text style={styles.navIcon}>👥</Text>
            <Text style={styles.navText}>{content.communityNav}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={navigateToProfile}>
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navText}>{content.profileNav}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(139, 69, 19, 0.9)',
  },
  topRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  messagesIcon: {
    marginRight: 15,
    padding: 5,
  },
  messagesIconText: {
    fontSize: 20,
  },
  languageToggle: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  languageText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  discoverIcon: {
    backgroundColor: '#FF9F43',
  },
  createIcon: {
    backgroundColor: '#36BD78',
  },
  communityIcon: {
    backgroundColor: '#5E7CE2',
  },
  voiceIcon: {
    backgroundColor: '#A85DD1',
  },
  icon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  cardDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 69, 19, 0.9)',
    paddingVertical: 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    alignItems: 'center',
    padding: 5,
  },
  navIcon: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 4,
  },
  navText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
});

export default HomeScreen;