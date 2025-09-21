import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  FlatList,
  TextInput,
  Dimensions,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const MessagingScreen = ({ navigation }) => {
  const [chats, setChats] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState('EN');

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate fetching chat data
    const mockChats = [
      {
        id: '1',
        name: 'Priya Sharma',
        lastMessage: 'Looking forward to our collaboration!',
        timestamp: '2 hours ago',
        unreadCount: 2,
        profilePic: 'https://randomuser.me/api/portraits/women/32.jpg',
        isOnline: true
      },
      {
        id: '2',
        name: 'Rajesh Kumar',
        lastMessage: 'Can we schedule a meeting next week?',
        timestamp: '1 day ago',
        unreadCount: 0,
        profilePic: 'https://randomuser.me/api/portraits/men/22.jpg',
        isOnline: false
      },
      {
        id: '3',
        name: 'Anjali Patel',
        lastMessage: 'Thanks for the feedback on my designs!',
        timestamp: '3 days ago',
        unreadCount: 5,
        profilePic: 'https://randomuser.me/api/portraits/women/65.jpg',
        isOnline: true
      },
      {
        id: '4',
        name: 'Vikram Singh',
        lastMessage: 'The samples will be ready by tomorrow.',
        timestamp: '1 week ago',
        unreadCount: 0,
        profilePic: 'https://randomuser.me/api/portraits/men/45.jpg',
        isOnline: false
      },
      {
        id: '5',
        name: 'Meera Desai',
        lastMessage: 'Let me know your thoughts on the proposal.',
        timestamp: '2 weeks ago',
        unreadCount: 1,
        profilePic: 'https://randomuser.me/api/portraits/women/12.jpg',
        isOnline: true
      }
    ];
    setChats(mockChats);
  }, []);

  const navigateToChatDetail = (chat) => {
    navigation.navigate('ChatDetail', { chat });
  };

  const startNewChat = () => {
    // In a real app, this would navigate to a screen with influencers/artisans list
    Alert.alert(
      "New Chat",
      "This would open a list of influencers/artisans from your community",
      [{ text: "OK" }]
    );
  };

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const content = {
    title: language === 'EN' ? 'Messages' : 'संदेश',
    searchPlaceholder: language === 'EN' ? 'Search conversations...' : 'बातचीत खोजें...',
    newChat: language === 'EN' ? 'Start New Chat' : 'नई चैट शुरू करें',
    noChats: language === 'EN' ? 'No conversations yet' : 'अभी तक कोई बातचीत नहीं हुई है',
    noResults: language === 'EN' ? 'No matches found' : 'कोई परिणाम नहीं मिला'
  };

  const renderChatItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.chatItem} 
      onPress={() => navigateToChatDetail(item)}
    >
      <View style={styles.avatarContainer}>
        <Image source={{ uri: item.profilePic }} style={styles.avatar} />
        {item.isOnline && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        
        <View style={styles.chatPreview}>
          <Text 
            style={[styles.lastMessage, item.unreadCount > 0 && styles.unreadMessage]}
            numberOfLines={1}
          >
            {item.lastMessage}
          </Text>
          
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>{content.title}</Text>
        
        <TouchableOpacity 
          onPress={() => setLanguage(language === 'EN' ? 'HI' : 'EN')}
          style={styles.languageToggle}
        >
          <Text style={styles.languageText}>{language}</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={content.searchPlaceholder}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Chats List */}
      {filteredChats.length > 0 ? (
        <FlatList
          data={filteredChats}
          renderItem={renderChatItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatsList}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="chatbubble-ellipses-outline" size={64} color="#ccc" />
          <Text style={styles.emptyStateText}>
            {searchQuery ? content.noResults : content.noChats}
          </Text>
        </View>
      )}

      {/* New Chat Button */}
      <TouchableOpacity style={styles.newChatButton} onPress={startNewChat}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  languageToggle: {
    backgroundColor: '#8B451D',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  languageText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    margin: 16,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#333',
  },
  chatsList: {
    paddingBottom: 16,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f9f9f9',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#fff',
  },
  chatContent: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  chatPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    fontSize: 14,
    color: '#999',
    flex: 1,
    marginRight: 8,
  },
  unreadMessage: {
    color: '#333',
    fontWeight: '500',
  },
  unreadBadge: {
    backgroundColor: '#8B451D',
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  unreadCount: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
    textAlign: 'center',
  },
  newChatButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#8B451D',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default MessagingScreen;