import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';

// You can use these emoji/icons as fallback if vector icons have issues
const Icon = ({ name, size, color, style }) => {
  const iconMap = {
    'hands-helping': '🤝',
    'language': '🌐',
    'paint-brush': '🎨',
    'tshirt': '👕',
    'gem': '💎',
    'image': '🖼️',
  };
  
  return (
    <Text style={[{ fontSize: size, color }, style]}>
      {iconMap[name] || '⭐'}
    </Text>
  );
};

const SplashScreen = ({ navigation }) => {
  const [progress] = useState(new Animated.Value(0));
  const [statusText, setStatusText] = useState('Checking authentication status...');

  useEffect(() => {
    // Simulate app initialization process
    const initApp = async () => {
      // Step 1: Loading resources
      await new Promise(resolve => setTimeout(resolve, 800));
      setStatusText('Loading resources...');
      Animated.timing(progress, {
        toValue: 0.3,
        duration: 500,
        easing: Easing.ease,
        useNativeDriver: false,
      }).start();

      // Step 2: Checking network connection
      await new Promise(resolve => setTimeout(resolve, 800));
      setStatusText('Checking network connection...');
      Animated.timing(progress, {
        toValue: 0.6,
        duration: 500,
        easing: Easing.ease,
        useNativeDriver: false,
      }).start();

      // Step 3: Initializing AI engine
      await new Promise(resolve => setTimeout(resolve, 800));
      setStatusText('Initializing AI engine...');
      Animated.timing(progress, {
        toValue: 0.8,
        duration: 500,
        easing: Easing.ease,
        useNativeDriver: false,
      }).start();

      // Step 4: Checking login status
      await new Promise(resolve => setTimeout(resolve, 800));
      setStatusText('Checking login status...');
      Animated.timing(progress, {
        toValue: 1,
        duration: 500,
        easing: Easing.ease,
        useNativeDriver: false,
      }).start(() => {
        // After animation completes, check login status
        checkLoginStatus();
      });
    };

    initApp();
  }, []);

  const checkLoginStatus = async () => {
    // In a real app, you would check actual authentication status
    try {
      // Example: Check if user token exists in AsyncStorage
      // const userToken = await AsyncStorage.getItem('userToken');
      const isLoggedIn = false; // Replace with your actual auth check
      
      if (isLoggedIn) {
        setStatusText('Redirecting to Home...');
        setTimeout(() => {
          navigation.replace('Home');
        }, 1000);
      } else {
        setStatusText('Redirecting to Welcome...');
        setTimeout(() => {
          navigation.replace('Welcome');
        }, 1000);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setStatusText('Redirecting to Welcome...');
      setTimeout(() => {
        navigation.replace('Welcome');
      }, 1000);
    }
  };

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.splashCard}>
        <View style={styles.logo}>
          <Icon name="hands-helping" size={40} color="#fff" />
        </View>
        <Text style={styles.title}>Hunar Haat</Text>
        <Text style={styles.tagline}>Helping Artisans Shine on Instagram</Text>
        
        <View style={styles.loadingBar}>
          <Animated.View style={[styles.progress, { width: progressWidth }]} />
        </View>
        
        <Text style={styles.statusText}>{statusText}</Text>
        
        <View style={styles.languageBadge}>
          <Icon name="language" size={14} color="#2575fc" />
          <Text style={styles.languageText}> Supports English & Hindi</Text>
        </View>
        
        <View style={styles.artisanIcons}>
          <Icon name="paint-brush" size={20} color="#6a11cb" style={styles.icon} />
          <Icon name="tshirt" size={20} color="#6a11cb" style={styles.icon} />
          <Icon name="gem" size={20} color="#6a11cb" style={styles.icon} />
          <Icon name="image" size={20} color="#6a11cb" style={styles.icon} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#6a11cb',
    padding: 20,
  },
  splashCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 5,
    width: Dimensions.get('window').width * 0.9,
    maxWidth: 400,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#6a11cb',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  loadingBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
    overflow: 'hidden',
    marginVertical: 30,
  },
  progress: {
    height: '100%',
    backgroundColor: '#6a11cb',
    borderRadius: 3,
  },
  statusText: {
    color: '#666',
    fontSize: 14,
    marginTop: 20,
    textAlign: 'center',
  },
  languageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f8ff',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#d0e5ff',
  },
  languageText: {
    color: '#2575fc',
    fontSize: 14,
    marginLeft: 5,
  },
  artisanIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  icon: {
    marginHorizontal: 10,
  },
});

export default SplashScreen;