import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Alert,
  Animated,
  Easing,
  Modal,
  StatusBar
} from 'react-native';
import { Ionicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const VoiceAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [modalVisible, setModalVisible] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scrollViewRef = useRef();

  // Language content
  const content = {
    EN: {
      title: 'Voice Assistant',
      listening: 'Listening...',
      tapToStart: 'Tap to speak',
      processing: 'Processing...',
      suggestedCaption: 'Suggested Caption:',
      postNow: 'Post Now',
      schedule: 'Schedule',
      save: 'Save',
      instructions: 'How can I help you today?',
      greeting: 'Hello! I\'m your voice assistant. How can I help you with your content creation today?',
      placeholder: 'Type your message here...',
      suggestions: [
        "Create a pottery reel caption",
        "Generate hashtags for handmade products",
        "Write a post about my craft journey",
        "Suggest ideas for my next project"
      ]
    },
    HI: {
      title: 'आवाज सहायक',
      listening: 'सुन रहा हूं...',
      tapToStart: 'बोलने के लिए टैप करें',
      processing: 'प्रोसेसिंग...',
      suggestedCaption: 'सुझाया गया कैप्शन:',
      postNow: 'अभी पोस्ट करें',
      schedule: 'शेड्यूल करें',
      save: 'सहेजें',
      instructions: 'आज मैं आपकी कैसे मदद कर सकता हूं?',
      greeting: 'नमस्ते! मैं आपकी आवाज सहायक हूं। आज मैं आपकी सामग्री निर्माण में कैसे मदद कर सकता हूं?',
      placeholder: 'अपना संदेश यहाँ टाइप करें...',
      suggestions: [
        "एक पॉटरी रील कैप्शन बनाएं",
        "हस्तनिर्मित उत्पादों के लिए हैशटैग जेनरेट करें",
        "मेरी क्राफ्ट यात्रा के बारे में एक पोस्ट लिखें",
        "मेरे अगले प्रोजेक्ट के लिए विचार सुझाएं"
      ]
    }
  };

  useEffect(() => {
    // Add initial greeting message
    addAssistantMessage(content[language].greeting, true);
  }, []);

  useEffect(() => {
    if (isListening) {
      // Start pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 500,
            easing: Easing.ease,
            useNativeDriver: true
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            easing: Easing.ease,
            useNativeDriver: true
          })
        ])
      ).start();
    } else {
      // Stop animation
      pulseAnim.setValue(1);
    }
  }, [isListening]);

  const toggleLanguage = () => {
    const newLanguage = language === 'EN' ? 'HI' : 'EN';
    setLanguage(newLanguage);
  };

  const addMessage = (text, isUser = false) => {
    const newMessage = {
      id: Date.now().toString(),
      text,
      isUser,
      timestamp: getCurrentTime(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addAssistantMessage = (text, withSuggestions = false) => {
    const newMessage = {
      id: Date.now().toString(),
      text,
      isUser: false,
      timestamp: getCurrentTime(),
      withSuggestions,
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const generateResponse = (userMessage) => {
    let response = '';
    let actionRequired = false;
    
    if (userMessage.toLowerCase().includes('caption') || userMessage.includes('कैप्शन')) {
      response = language === 'EN' 
        ? "Here's a caption for your pottery reel:\n\nWatch as clay transforms into art! Each piece tells a story of patience and creativity. #PotteryLove #HandmadeArt #ClayCreation #ArtisanLife #WheelMagic"
        : "आपके पॉटरी रील के लिए एक कैप्शन:\n\nमिट्टी की कला में बदलते हुए देखें! हर टुकड़ा धैर्य और रचनात्मकता की कहानी कहता है। #पॉटरीप्रेम #हस्तनिर्मितकला #मिट्टीकीकला #कलाकारजीवन #चाकजादू";
      actionRequired = true;
    } else if (userMessage.toLowerCase().includes('hashtag') || userMessage.includes('हैशटैग')) {
      response = language === 'EN' 
        ? "Here are some hashtags for your handmade products:\n\n#HandmadeWithLove #ArtisanMade #CraftCommunity #SupportSmallBusiness #Handcrafted #MadeWithLove #UniqueCreations #LocalArtisan"
        : "आपके हस्तनिर्मित उत्पादों के लिए कुछ हैशटैग:\n\n#प्यारसेबनायागया #कलाकारद्वाराबनाया #क्राफ्टसमुदाय #छोटेव्यवसायकासमर्थन #हस्तनिर्मित #प्यारसेबनाया #अनोखीरचनाएं #स्थानीयकलाकार";
      actionRequired = true;
    } else {
      response = language === 'EN' 
        ? "I can help you with content creation for your crafts and social media. Try asking me to create captions, generate hashtags, or suggest ideas for your next project!"
        : "मैं आपकी क्राफ्ट और सोशल मीडिया के लिए कंटेंट क्रिएशन में मदद कर सकता हूं। मुझे कैप्शन बनाने, हैशटैग जेनरेट करने या आपके अगले प्रोजेक्ट के लिए विचार सुझाने के लिए कहें!";
    }
    
    setTimeout(() => {
      addAssistantMessage(response);
      
      if (actionRequired) {
        // For React Native, we'll show action buttons in a different way
        // You could implement these as separate message types or components
      }
    }, 1000);
  };

  const handleSend = () => {
    if (inputText.trim() === '') return;
    
    addMessage(inputText, true);
    setInputText('');
    setTimeout(() => generateResponse(inputText), 1000);
  };

  const startListening = () => {
    setIsListening(true);
    setModalVisible(true);
    
    // Simulate listening for 3 seconds
    setTimeout(() => {
      stopListening();
      const query = language === 'EN' 
        ? "Create a pottery reel caption for tomorrow"
        : "कल के लिए एक पॉटरी रील कैप्शन बनाएं";
      
      addMessage(query, true);
      setTimeout(() => generateResponse(query), 1000);
    }, 3000);
  };

  const stopListening = () => {
    setIsListening(false);
    setModalVisible(false);
  };

  const handleSuggestionPress = (suggestion) => {
    addMessage(suggestion, true);
    setTimeout(() => generateResponse(suggestion), 1000);
  };

  const renderMessage = ({ item }) => {
    if (item.isUser) {
      return (
        <View style={styles.userMessageContainer}>
          <View style={styles.userMessage}>
            <Text style={styles.userMessageText}>{item.text}</Text>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
        </View>
      );
    } else {
      return (
        <View style={styles.assistantMessageContainer}>
          <View style={styles.assistantHeader}>
            <View style={styles.assistantAvatar}>
              <Text style={styles.avatarText}>AI</Text>
            </View>
            <Text style={styles.assistantName}>Assistant</Text>
          </View>
          <View style={styles.assistantMessage}>
            <Text style={styles.assistantMessageText}>{item.text}</Text>
            {item.withSuggestions && (
              <View style={styles.suggestionsContainer}>
                {content[language].suggestions.map((suggestion, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionChip}
                    onPress={() => handleSuggestionPress(suggestion)}
                  >
                    <Text style={styles.suggestionText}>{suggestion}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{content[language].title}</Text>
        <TouchableOpacity style={styles.languageToggle} onPress={toggleLanguage}>
          <Text style={styles.languageText}>{language}</Text>
        </TouchableOpacity>
      </View>
      
      {/* Chat Container */}
      <FlatList
        ref={scrollViewRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        style={styles.chatContainer}
        onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
      />
      
      {/* Input Area */}
      <View style={styles.inputArea}>
        <TextInput
          style={styles.messageInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder={content[language].placeholder}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity 
          style={[styles.micButton, isListening && styles.listeningButton]}
          onPress={isListening ? stopListening : startListening}
        >
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <Ionicons name="mic" size={24} color="white" />
          </Animated.View>
        </TouchableOpacity>
      </View>
      
      {/* Listening Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={stopListening}
      >
        <TouchableOpacity 
          style={styles.listeningOverlay}
          activeOpacity={1}
          onPress={stopListening}
        >
          <View style={styles.listeningContent}>
            <View style={styles.listeningIcon}>
              <Ionicons name="mic" size={60} color="white" />
            </View>
            <Text style={styles.listeningText}>{content[language].listening}</Text>
            <Text style={styles.tapToStop}>
              {language === 'EN' ? 'Tap to stop' : 'रोकने के लिए टैप करें'}
            </Text>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#8B4513',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  languageToggle: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 20,
  },
  languageText: {
    fontWeight: 'bold',
    color: 'white',
  },
  chatContainer: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 10,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
    marginBottom: 15,
  },
  userMessage: {
    backgroundColor: '#6a11cb',
    padding: 15,
    borderRadius: 18,
    borderBottomRightRadius: 5,
    maxWidth: '75%',
  },
  userMessageText: {
    color: 'white',
    fontSize: 16,
  },
  assistantMessageContainer: {
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  assistantHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  assistantAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#8B4513',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  assistantName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  assistantMessage: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 18,
    borderBottomLeftRadius: 5,
    maxWidth: '75%',
    marginLeft: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  assistantMessageText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  suggestionsContainer: {
    marginTop: 10,
  },
  suggestionChip: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 20,
    marginBottom: 10,
  },
  suggestionText: {
    fontSize: 14,
  },
  timestamp: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 5,
    alignSelf: 'flex-end',
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  messageInput: {
    flex: 1,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    fontSize: 16,
    marginRight: 15,
  },
  micButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#8B4513',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B4513',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  listeningButton: {
    backgroundColor: '#e74c3c',
  },
  listeningOverlay: {
    flex: 1,
    backgroundColor: 'rgba(139, 69, 19, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listeningContent: {
    alignItems: 'center',
  },
  listeningIcon: {
    marginBottom: 20,
  },
  listeningText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  tapToStop: {
    fontSize: 16,
    color: 'white',
    opacity: 0.8,
  },
});

export default VoiceAssistant;