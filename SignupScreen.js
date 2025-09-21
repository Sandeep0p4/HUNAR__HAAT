import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const SignupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [craftDescription, setCraftDescription] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedKeywords, setExtractedKeywords] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [instagramConnected, setInstagramConnected] = useState(false);

  // Sample craft categories
  const craftCategories = [
    'Pottery & Ceramics',
    'Textiles & Weaving',
    'Jewelry Making',
    'Woodworking',
    'Metal Crafts',
    'Painting & Art',
    'Leatherwork',
    'Other'
  ];

  const handleVoiceInput = () => {
    setIsRecording(true);
    // Simulate voice recording and processing
    setTimeout(() => {
      setIsRecording(false);
      setIsProcessing(true);
      // Simulate speech-to-text and translation
      setTimeout(() => {
        setCraftDescription('I make handmade pottery and ceramic items');
        setIsProcessing(false);
        // Simulate keyword extraction
        setTimeout(() => {
          setExtractedKeywords(['pottery', 'ceramic', 'handmade']);
          setSelectedCategory('Pottery & Ceramics');
        }, 800);
      }, 1500);
    }, 2000);
  };

  const handleSignup = () => {
    if (!name || !phone || !selectedCategory) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    // Simulate signup process
    Alert.alert(
      'Success!',
      'Your account has been created successfully',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Home'),
        }
      ]
    );
  };

  const connectInstagram = () => {
    Alert.alert(
      'Connect Instagram',
      'This will connect your Instagram account to the app',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Connect',
          onPress: () => setInstagramConnected(true)
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join the community of artisans</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Phone Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <Text style={styles.label}>Describe Your Craft *</Text>
          <View style={styles.voiceInputContainer}>
            <TextInput
              style={[styles.input, styles.craftInput]}
              placeholder="Describe what you make or do"
              multiline
              value={craftDescription}
              onChangeText={setCraftDescription}
            />
            <TouchableOpacity 
              style={styles.voiceButton}
              onPress={handleVoiceInput}
              disabled={isRecording || isProcessing}
            >
              {isRecording ? (
                <ActivityIndicator color="#fff" />
              ) : isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <FontAwesome name="microphone" size={20} color="white" />
              )}
            </TouchableOpacity>
          </View>

          {extractedKeywords.length > 0 && (
            <View style={styles.keywordsContainer}>
              <Text style={styles.label}>Detected Keywords:</Text>
              <View style={styles.keywordsList}>
                {extractedKeywords.map((keyword, index) => (
                  <View key={index} style={styles.keywordPill}>
                    <Text style={styles.keywordText}>{keyword}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <Text style={styles.label}>Select Your Craft Category *</Text>
          <View style={styles.categoriesContainer}>
            {craftCategories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.categoryPill,
                  selectedCategory === category && styles.selectedCategoryPill
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category && styles.selectedCategoryText
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.instagramContainer}>
            <Text style={styles.label}>Connect Instagram Account</Text>
            <Text style={styles.instagramSubtext}>
              Connect now to start growing your presence, or skip and do it later
            </Text>
            <TouchableOpacity 
              style={[
                styles.instagramButton,
                instagramConnected && styles.instagramConnectedButton
              ]}
              onPress={connectInstagram}
            >
              <Text style={styles.instagramButtonText}>
                {instagramConnected ? 'Connected to Instagram' : 'Connect Instagram'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.signupButton}
            onPress={handleSignup}
          >
            <Text style={styles.signupButtonText}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.skipButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.skipButtonText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  voiceInputContainer: {
    position: 'relative',
  },
  craftInput: {
    paddingRight: 60,
  },
  voiceButton: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: '#8B4513',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keywordsContainer: {
    marginBottom: 20,
  },
  keywordsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  keywordPill: {
    backgroundColor: '#e9dcc9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
  },
  keywordText: {
    color: '#8B4513',
    fontSize: 14,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  categoryPill: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  selectedCategoryPill: {
    backgroundColor: '#8B4513',
  },
  categoryText: {
    color: '#666',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  instagramContainer: {
    marginBottom: 25,
  },
  instagramSubtext: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  instagramButton: {
    backgroundColor: '#405DE6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  instagramConnectedButton: {
    backgroundColor: '#4CAF50',
  },
  instagramButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  signupButton: {
    backgroundColor: '#8B4513',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  signupButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  skipButton: {
    padding: 10,
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#666',
    fontSize: 16,
  },
});

export default SignupScreen;