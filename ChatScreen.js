import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const ChatScreen = ({ navigation, route }) => {
  const { chat } = route.params;
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef(null);
  const textInputRef = useRef(null);

  // Mock data - replace with actual API calls and socket.io integration
  useEffect(() => {
    // Simulate fetching message history
    const mockMessages = [
      {
        id: '1',
        text: 'Hi there! I loved your latest pottery work.',
        sender: 'them',
        timestamp: '10:30 AM',
        type: 'text'
      },
      {
        id: '2',
        text: 'Thank you so much! I really appreciate that.',
        sender: 'me',
        timestamp: '10:32 AM',
        type: 'text'
      },
      {
        id: '3',
        text: 'I was wondering if you would be interested in a collaboration?',
        sender: 'them',
        timestamp: '10:33 AM',
        type: 'text'
      },
      {
        id: '4',
        text: 'I have a new collection coming up and think your style would be perfect.',
        sender: 'them',
        timestamp: '10:33 AM',
        type: 'text'
      },
      {
        id: '5',
        text: 'That sounds interesting! Can you share more details?',
        sender: 'me',
        timestamp: '10:35 AM',
        type: 'text'
      },
      {
        id: '6',
        text: 'https://example.com/reel-preview',
        sender: 'them',
        timestamp: '10:36 AM',
        type: 'media',
        mediaType: 'reel',
        caption: 'Check out this reel I made about the collection'
      },
      {
        id: '7',
        text: 'https://example.com/image-preview.jpg',
        sender: 'them',
        timestamp: '10:37 AM',
        type: 'media',
        mediaType: 'image',
        caption: 'Some sample designs'
      }
    ];
    
    setTimeout(() => {
      setMessages(mockMessages);
      setIsLoading(false);
      
      // Scroll to bottom after messages load
      setTimeout(() => {
        if (flatListRef.current) {
          flatListRef.current.scrollToEnd({ animated: false });
        }
      }, 100);
    }, 1000);
  }, []);

  const sendMessage = () => {
    if (newMessage.trim() === '') return;
    
    const message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };
    
    setMessages(prev => [...prev, message]);
    setNewMessage('');
    
    // Simulate response after a delay
    setTimeout(() => {
      const response = {
        id: Date.now().toString(),
        text: 'Thanks for your message! I\'ll get back to you soon.',
        sender: 'them',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      };
      setMessages(prev => [...prev, response]);
      
      // Scroll to bottom after receiving response
      setTimeout(() => {
        if (flatListRef.current) {
          flatListRef.current.scrollToEnd({ animated: true });
        }
      }, 100);
    }, 2000);
    
    // Scroll to bottom after sending message
    setTimeout(() => {
      if (flatListRef.current) {
        flatListRef.current.scrollToEnd({ animated: true });
      }
    }, 100);
  };

  const sendCollabRequest = () => {
    Alert.alert(
      "Send Collaboration Request",
      "Are you sure you want to send a collaboration request to " + chat.name + "?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Send Request", 
          onPress: () => {
            const requestMessage = {
              id: Date.now().toString(),
              text: 'I would like to formally request a collaboration with you.',
              sender: 'me',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              type: 'collab_request'
            };
            
            setMessages(prev => [...prev, requestMessage]);
            setNewMessage('');
            
            // Scroll to bottom
            setTimeout(() => {
              if (flatListRef.current) {
                flatListRef.current.scrollToEnd({ animated: true });
              }
            }, 100);
          }
        }
      ]
    );
  };

  const renderMessageItem = ({ item }) => {
    const isMe = item.sender === 'me';
    
    return (
      <View style={[styles.messageContainer, isMe ? styles.myMessageContainer : styles.theirMessageContainer]}>
        {!isMe && (
          <Image source={{ uri: chat.profilePic }} style={styles.messageAvatar} />
        )}
        
        <View style={[styles.messageBubble, isMe ? styles.myMessageBubble : styles.theirMessageBubble]}>
          {item.type === 'media' && (
            <View style={styles.mediaContainer}>
              <Image 
                source={{ uri: item.text }} 
                style={styles.mediaPreview} 
                resizeMode="cover"
              />
              <View style={styles.mediaOverlay}>
                {item.mediaType === 'reel' ? (
                  <FontAwesome name="play-circle" size={30} color="white" />
                ) : (
                  <MaterialIcons name="photo" size={30} color="white" />
                )}
              </View>
            </View>
          )}
          
          {item.type === 'collab_request' ? (
            <View style={styles.collabRequest}>
              <Text style={[styles.messageText, isMe ? styles.myMessageText : styles.theirMessageText]}>
                {item.text}
              </Text>
              <View style={styles.collabButtons}>
                <TouchableOpacity style={styles.acceptButton}>
                  <Text style={styles.buttonText}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.declineButton}>
                  <Text style={styles.buttonText}>Decline</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <Text style={[styles.messageText, isMe ? styles.myMessageText : styles.theirMessageText]}>
              {item.text}
            </Text>
          )}
          
          {item.caption && (
            <Text style={styles.captionText}>{item.caption}</Text>
          )}
          
          <Text style={[styles.timestamp, isMe ? styles.myTimestamp : styles.theirTimestamp]}>
            {item.timestamp}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          
          <View style={styles.headerProfile}>
            <Image source={{ uri: chat.profilePic }} style={styles.profileImage} />
            <View style={styles.headerText}>
              <Text style={styles.profileName}>{chat.name}</Text>
              {chat.isOnline && <Text style={styles.onlineStatus}>Online</Text>}
            </View>
          </View>
          
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="ellipsis-vertical" size={20} color="#333" />
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#8B451D" />
            <Text style={styles.loadingText}>Loading messages...</Text>
          </View>
        ) : (
          <KeyboardAvoidingView 
            style={styles.keyboardAvoidingView}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
          >
            <>
              {/* Messages List */}
              <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessageItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.messagesList}
                onContentSizeChange={() => flatListRef.current.scrollToEnd({ animated: true })}
                onLayout={() => flatListRef.current.scrollToEnd({ animated: true })}
                keyboardDismissMode="on-drag"
                keyboardShouldPersistTaps="handled"
              />

              {/* Quick Actions */}
              <View style={styles.quickActions}>
                <TouchableOpacity style={styles.quickActionButton} onPress={sendCollabRequest}>
                  <Ionicons name="hand-left" size={18} color="#fff" />
                  <Text style={styles.quickActionText}>Send Collab Request</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.quickActionButton} onPress={() => Alert.alert("Share Idea", "This would open your saved ideas/posts")}>
                  <Ionicons name="share-social" size={18} color="#fff" />
                  <Text style={styles.quickActionText}>Share Idea/Post</Text>
                </TouchableOpacity>
              </View>

              {/* Message Input */}
              <View style={styles.inputContainer}>
                <TouchableOpacity style={styles.attachmentButton}>
                  <Ionicons name="attach" size={24} color="#8B451D" />
                </TouchableOpacity>
                
                <TextInput
                  ref={textInputRef}
                  style={styles.textInput}
                  placeholder="Type a message..."
                  value={newMessage}
                  onChangeText={setNewMessage}
                  multiline
                  maxLength={500}
                />
                
                <TouchableOpacity 
                  style={[styles.sendButton, !newMessage && styles.sendButtonDisabled]} 
                  onPress={sendMessage}
                  disabled={!newMessage}
                >
                  <Ionicons name="send" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </>
          </KeyboardAvoidingView>
        )}
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 4,
  },
  headerProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 12,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  headerText: {
    marginLeft: 12,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  onlineStatus: {
    fontSize: 12,
    color: '#4CAF50',
  },
  headerButton: {
    padding: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  messagesList: {
    padding: 16,
    paddingBottom: 8,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  myMessageContainer: {
    justifyContent: 'flex-end',
  },
  theirMessageContainer: {
    justifyContent: 'flex-start',
  },
  messageAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 18,
    marginHorizontal: 4,
  },
  myMessageBubble: {
    backgroundColor: '#8B451D',
    borderBottomRightRadius: 4,
  },
  theirMessageBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageText: {
    fontSize: 16,
  },
  myMessageText: {
    color: '#fff',
  },
  theirMessageText: {
    color: '#333',
  },
  timestamp: {
    fontSize: 10,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  myTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  theirTimestamp: {
    color: '#999',
  },
  mediaContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  mediaPreview: {
    width: 200,
    height: 150,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  mediaOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captionText: {
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 4,
    color: '#666',
  },
  collabRequest: {
    alignItems: 'center',
  },
  collabButtons: {
    flexDirection: 'row',
    marginTop: 8,
  },
  acceptButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  declineButton: {
    backgroundColor: '#f44336',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8B451D',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 6,
  },
  quickActionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  attachmentButton: {
    padding: 8,
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 10 : 8,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#8B451D',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  sendButtonDisabled: {
    backgroundColor: '#ccc',
  },
});

export default ChatScreen;