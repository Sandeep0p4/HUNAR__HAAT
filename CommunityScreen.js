import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  StatusBar,
  FlatList,
  Modal,
  Dimensions,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// This would typically come from a global state or context
const useChatManager = () => {
  const addChatToMessagingScreen = (user) => {
    // In a real app, this would update your global state or make an API call
    // to add this chat to your messaging screen
    console.log(`Adding chat with ${user.name} to messaging screen`);
    
    // Simulate adding to a global chats array (replace with your actual state management)
    const newChat = {
      id: user.username,
      name: user.name,
      lastMessage: 'You started a conversation',
      timestamp: 'Just now',
      unreadCount: 0,
      profilePic: user.avatar,
      isOnline: true
    };
    
    // This would typically dispatch an action to your state management
    // For example with Redux: dispatch({ type: 'ADD_CHAT', payload: newChat });
    // Or update a context: setChats(prev => [...prev, newChat]);
    
    return newChat;
  };

  return { addChatToMessagingScreen };
};

const CommunityScreen = ({ navigation }) => {
  const [posts, setPosts] = useState([
    {
      id: '1',
      user: {
        name: 'Priya Pottery',
        username: '@priyapottery',
        avatar: 'https://images.unsplash.com/photo-1545239351-ef35f43d514b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
      },
      content: 'Just learned a new glazing technique that creates amazing patterns! Happy to share tips with fellow potters. 🎨',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      likes: 24,
      comments: 8,
      isLiked: false,
      timestamp: '2 hours ago',
      category: 'Tips & Techniques'
    },
    {
      id: '2',
      user: {
        name: 'Weave Master',
        username: '@weavemaster',
        avatar: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
      },
      content: 'Looking for a textile artist to collaborate on a mixed-media installation for an upcoming exhibition. DM if interested!',
      image: null,
      likes: 15,
      comments: 5,
      isLiked: false,
      timestamp: '5 hours ago',
      category: 'Collab Request'
    },
    {
      id: '3',
      user: {
        name: 'Metal Art Studio',
        username: '@metalartstudio',
        avatar: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
      },
      content: 'From struggling to get my first order to now having a waiting list - never give up on your craft! Sharing my journey in stories today. ✨',
      image: 'https://images.unsplash.com/photo-1596541223130-4e33066ddf83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      likes: 42,
      comments: 12,
      isLiked: false,
      timestamp: '1 day ago',
      category: 'Growth Journey'
    }
  ]);

  const [newPostText, setNewPostText] = useState('');
  const [isComposerVisible, setIsComposerVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Tips');

  const categories = ['Tips', 'Collab', 'Journey', 'Question'];
  const { addChatToMessagingScreen } = useChatManager();

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  const handleAddPost = () => {
    if (!newPostText.trim()) return;

    const newPost = {
      id: Date.now().toString(),
      user: {
        name: 'You',
        username: '@yourusername',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
      },
      content: newPostText,
      image: null,
      likes: 0,
      comments: 0,
      isLiked: false,
      timestamp: 'Just now',
      category: selectedCategory
    };

    setPosts([newPost, ...posts]);
    setNewPostText('');
    setIsComposerVisible(false);
  };

  // Function to handle message button click
  const handleMessage = (user) => {
    // Add the chat to the messaging screen first
    const newChat = addChatToMessagingScreen(user);
    
    // Then navigate to ChatScreen with the user's details
    navigation.navigate('ChatDetail', {
      chat: newChat
    });
  };

  // Function to handle collaboration request
  const handleCollabRequest = (user) => {
    Alert.alert(
      "Send Collaboration Request",
      `Are you sure you want to send a collaboration request to ${user.name}?`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Send Request", 
          onPress: () => {
            // In a real app, this would make an API call to send the request
            // For now, we'll simulate a successful response after a short delay
            
            // Show loading state
            Alert.alert(
              "Request Sent",
              `Your collaboration request has been sent to ${user.name}.`,
              [
                {
                  text: "OK",
                  onPress: () => {
                    // Simulate the request being accepted after a delay
                    setTimeout(() => {
                      Alert.alert(
                        "Request Accepted!",
                        `${user.name} has accepted your collaboration request. You can now start chatting.`,
                        [
                          {
                            text: "Start Chatting",
                            onPress: () => {
                              // Add the chat to the messaging screen first
                              const newChat = addChatToMessagingScreen(user);
                              
                              // Then navigate to ChatScreen with the user's details
                              navigation.navigate('ChatDetail', {
                                chat: newChat
                              });
                            }
                          }
                        ]
                      );
                    }, 2000);
                  }
                }
              ]
            );
          }
        }
      ]
    );
  };

  const renderPost = ({ item }) => (
    <View style={styles.postCard}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.user.name}</Text>
          <Text style={styles.userUsername}>{item.user.username} • {item.timestamp}</Text>
        </View>
        <View style={[styles.categoryPill, styles[item.category.replace(/\s+/g, '')]]}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      </View>

      {/* Post Content */}
      <Text style={styles.postContent}>{item.content}</Text>

      {/* Post Image */}
      {item.image && (
        <Image source={{ uri: item.image }} style={styles.postImage} />
      )}

      {/* Post Actions */}
      <View style={styles.postActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleLike(item.id)}
        >
          <Text style={[styles.actionIcon, item.isLiked && styles.likedIcon]}>{item.isLiked ? '❤️' : '🤍'}</Text>
          <Text style={styles.actionText}>{item.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>{item.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleCollabRequest(item.user)}
        >
          <Text style={styles.actionIcon}>↗️</Text>
          <Text style={styles.actionText}>Collab</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleMessage(item.user)}
        >
          <Text style={styles.actionIcon}>✉️</Text>
          <Text style={styles.actionText}>Message</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#8B4513" barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community</Text>
        <Text style={styles.headerSubtitle}>Connect, learn and collaborate with fellow artisans</Text>
      </View>

      {/* Create Post Button */}
      <TouchableOpacity 
        style={styles.createButton}
        onPress={() => setIsComposerVisible(true)}
      >
        <Text style={styles.createButtonIcon}>+</Text>
        <Text style={styles.createButtonText}>Share something with the community</Text>
      </TouchableOpacity>

      {/* Posts List */}
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Composer Modal */}
      <Modal
        visible={isComposerVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsComposerVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.composerModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create Post</Text>
              <TouchableOpacity onPress={() => setIsComposerVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Category Selection */}
            <View style={styles.categoryContainer}>
              <Text style={styles.categoryLabel}>Category:</Text>
              <View style={styles.categoryOptions}>
                {categories.map(category => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryOption,
                      selectedCategory === category && styles.categoryOptionSelected
                    ]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text style={[
                      styles.categoryOptionText,
                      selectedCategory === category && styles.categoryOptionTextSelected
                    ]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Post Input */}
            <TextInput
              style={styles.postInput}
              placeholder="Share your tips, request collaboration, or inspire others with your journey..."
              multiline
              numberOfLines={4}
              value={newPostText}
              onChangeText={setNewPostText}
            />

            {/* Action Buttons */}
            <View style={styles.composerActions}>
              <TouchableOpacity 
                style={[styles.composerButton, styles.cancelButton]}
                onPress={() => setIsComposerVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.composerButton, styles.postButton, !newPostText.trim() && styles.disabledButton]}
                onPress={handleAddPost}
                disabled={!newPostText.trim()}
              >
                <Text style={styles.postButtonText}>Post</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 15,
    backgroundColor: '#8B4513',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  createButtonIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8B4513',
    marginRight: 10,
  },
  createButtonText: {
    fontSize: 16,
    color: '#666',
  },
  listContent: {
    padding: 15,
    paddingBottom: 30,
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  userUsername: {
    fontSize: 12,
    color: '#666',
  },
  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  Tips: {
    backgroundColor: '#e3f2fd',
  },
  Collab: {
    backgroundColor: '#e8f5e9',
  },
  Journey: {
    backgroundColor: '#fff3e0',
  },
  Question: {
    backgroundColor: '#fce4ec',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
  },
  postContent: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
    color: '#333',
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 5,
  },
  likedIcon: {
    color: '#e91e63',
  },
  actionText: {
    fontSize: 12,
    color: '#666',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  composerModal: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    fontSize: 24,
    color: '#666',
  },
  categoryContainer: {
    marginBottom: 15,
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  categoryOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
    marginBottom: 8,
  },
  categoryOptionSelected: {
    backgroundColor: '#8B4513',
  },
  categoryOptionText: {
    fontSize: 14,
    color: '#666',
  },
  categoryOptionTextSelected: {
    color: '#fff',
  },
  postInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 15,
  },
  composerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  composerButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '500',
  },
  postButton: {
    backgroundColor: '#8B4513',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  postButtonText: {
    color: '#fff',
    fontWeight: '500',
  },
});

export default CommunityScreen;