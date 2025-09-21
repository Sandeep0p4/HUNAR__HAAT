import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SuccessScreen = ({ navigation, route }) => {
  // Get data passed from Create screen
  const postUrl = route.params?.postUrl || 'https://www.instagram.com/p/ABC123/';
  const caption = route.params?.caption || '';
  const hashtags = route.params?.hashtags || '';

  const handleViewOnInstagram = () => {
    // Open the post in Instagram app or browser
    Linking.openURL(postUrl).catch(err => {
      console.error('Failed to open URL:', err);
      alert('Could not open Instagram. Please make sure the app is installed.');
    });
  };

  const handleCreateAnother = () => {
    navigation.navigate('Create');
  };

  const handleGoToHome = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#4CAF50" barStyle="light-content" />
      
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>✅</Text>
        </View>
        
        {/* Success Message */}
        <Text style={styles.title}>Posted Successfully!</Text>
        <Text style={styles.subtitle}>Your content is now live on Instagram</Text>
        
        {/* Post Preview */}
        <View style={styles.previewContainer}>
          <Text style={styles.previewTitle}>Preview:</Text>
          {caption ? (
            <Text style={styles.captionPreview} numberOfLines={2}>{caption}</Text>
          ) : null}
          {hashtags ? (
            <Text style={styles.hashtagsPreview} numberOfLines={1}>{hashtags}</Text>
          ) : null}
        </View>
        
        {/* Action Buttons */}
        <TouchableOpacity 
          style={[styles.button, styles.instagramButton]}
          onPress={handleViewOnInstagram}
        >
          <Text style={styles.buttonText}>View on Instagram</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.createButton]}
          onPress={handleCreateAnother}
        >
          <Text style={[styles.buttonText, styles.createButtonText]}>Create Another Post</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.homeButton]}
          onPress={handleGoToHome}
        >
          <Text style={[styles.buttonText, styles.homeButtonText]}>Back to Home</Text>
        </TouchableOpacity>
      </View>
      
      {/* Stats Section */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Your Post Performance</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Likes</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Comments</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Shares</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Reaches</Text>
          </View>
        </View>
        <Text style={styles.statsNote}>Stats will update shortly. Check back later!</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  icon: {
    fontSize: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  previewContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  captionPreview: {
    fontSize: 14,
    marginBottom: 8,
    color: '#333',
  },
  hashtagsPreview: {
    fontSize: 14,
    color: '#8B4513',
  },
  button: {
    width: '100%',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  instagramButton: {
    backgroundColor: '#405DE6', // Instagram color
  },
  createButton: {
    backgroundColor: '#f0f0f0',
  },
  homeButton: {
    backgroundColor: '#8B4513',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  createButtonText: {
    color: '#333',
  },
  homeButtonText: {
    color: '#fff',
  },
  statsContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  statsNote: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default SuccessScreen;