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
  Dimensions,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DiscoverScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('influencers');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample data for influencers
  const influencersData = [
    {
      id: '1',
      name: 'Crafty Hands',
      username: '@craftyhands',
      followers: '45.2K',
      engagement: '8.5%',
      profilePic: 'https://images.unsplash.com/photo-1545239351-ef35f43d514b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
      category: 'Pottery'
    },
    {
      id: '2',
      name: 'Weave Magic',
      username: '@weavemagic',
      followers: '32.7K',
      engagement: '7.2%',
      profilePic: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
      category: 'Textiles'
    },
    {
      id: '3',
      name: 'Metal Artisan',
      username: '@metalart',
      followers: '28.4K',
      engagement: '9.1%',
      profilePic: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
      category: 'Metalwork'
    },
    {
      id: '4',
      name: 'Wood Crafts',
      username: '@woodcrafts',
      followers: '51.8K',
      engagement: '6.8%',
      profilePic: 'https://images.unsplash.com/photo-1590172205842-7a6c8a697e52?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
      category: 'Woodworking'
    },
  ];

  // Sample data for trends
  const trendsData = [
    {
      id: '1',
      thumbnail: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
      caption: 'Watch how I transform clay into beautiful pottery pieces!',
      hashtags: '#pottery #handmade #clayart #crafts',
      likes: '12.4K',
      shares: '2.1K'
    },
    {
      id: '2',
      thumbnail: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
      caption: 'The art of weaving - from thread to masterpiece',
      hashtags: '#weaving #textileart #handloom #craft',
      likes: '8.7K',
      shares: '1.5K'
    },
    {
      id: '3',
      thumbnail: 'https://images.unsplash.com/photo-1596541223130-4e33066ddf83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
      caption: 'Creating intricate designs with metal',
      hashtags: '#metalart #handcrafted #artisan #design',
      likes: '15.2K',
      shares: '3.8K'
    },
  ];

  // Function to handle collaboration request
  const handleCollabRequest = (influencer) => {
    Alert.alert(
      "Send Collaboration Request",
      `Are you sure you want to send a collaboration request to ${influencer.name}?`,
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
              `Your collaboration request has been sent to ${influencer.name}.`,
              [
                {
                  text: "OK",
                  onPress: () => {
                    // Simulate the request being accepted after a delay
                    setTimeout(() => {
                      Alert.alert(
                        "Request Accepted!",
                        `${influencer.name} has accepted your collaboration request. You can now start chatting.`,
                        [
                          {
                            text: "Start Chatting",
                            onPress: () => {
                              // Navigate to ChatScreen with the influencer's details
                              navigation.navigate('ChatDetail', { 
                                chat: {
                                  id: influencer.id,
                                  name: influencer.name,
                                  profilePic: influencer.profilePic,
                                  isOnline: true
                                }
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

  const renderInfluencerItem = ({ item }) => (
    <View style={styles.influencerCard}>
      <Image source={{ uri: item.profilePic }} style={styles.profilePic} />
      <View style={styles.influencerInfo}>
        <Text style={styles.influencerName}>{item.name}</Text>
        <Text style={styles.influencerUsername}>{item.username}</Text>
        <Text style={styles.influencerCategory}>{item.category}</Text>
        <View style={styles.statsContainer}>
          <Text style={styles.statsText}>{item.followers} followers</Text>
          <Text style={styles.engagementText}>{item.engagement} avg. engagement</Text>
        </View>
      </View>
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.viewReelsButton]}
          onPress={() => navigation.navigate('InfluencerReels', { influencerId: item.id })}
        >
          <Text style={styles.actionButtonText}>View Reels</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.actionButton, styles.collabButton]}
          onPress={() => handleCollabRequest(item)}
        >
          <Text style={[styles.actionButtonText, styles.collabButtonText]}>Collab Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTrendItem = ({ item }) => (
    <View style={styles.trendCard}>
      <Image source={{ uri: item.thumbnail }} style={styles.trendThumbnail} />
      <View style={styles.trendContent}>
        <Text style={styles.trendCaption} numberOfLines={2}>{item.caption}</Text>
        <Text style={styles.trendHashtags} numberOfLines={1}>{item.hashtags}</Text>
        <View style={styles.trendStats}>
          <Text style={styles.trendLikes}>❤️ {item.likes}</Text>
          <Text style={styles.trendShares}>↗️ {item.shares}</Text>
        </View>
        <TouchableOpacity 
          style={styles.useIdeaButton}
          onPress={() => navigation.navigate('Create', { 
            prefilledCaption: item.caption, 
            prefilledHashtags: item.hashtags 
          })}
        >
          <Text style={styles.useIdeaButtonText}>Use This Idea</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#8B4513" barStyle="light-content" />
      
      {/* Header with Search */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover</Text>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search influencers or trends..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.voiceSearchButton}>
            <Text style={styles.voiceSearchIcon}>🎙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'influencers' && styles.activeTab]}
          onPress={() => setActiveTab('influencers')}
        >
          <Text style={[styles.tabText, activeTab === 'influencers' && styles.activeTabText]}>
            Influencers
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'trends' && styles.activeTab]}
          onPress={() => setActiveTab('trends')}
        >
          <Text style={[styles.tabText, activeTab === 'trends' && styles.activeTabText]}>
            Trends & Ideas
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content based on active tab */}
      {activeTab === 'influencers' ? (
        <FlatList
          data={influencersData}
          renderItem={renderInfluencerItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <FlatList
          data={trendsData}
          renderItem={renderTrendItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#8B4513',
    padding: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
  },
  voiceSearchButton: {
    backgroundColor: '#fff',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  voiceSearchIcon: {
    fontSize: 18,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#8B4513',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#8B4513',
    fontWeight: 'bold',
  },
  listContent: {
    padding: 15,
  },
  influencerCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  influencerInfo: {
    flex: 1,
  },
  influencerName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  influencerUsername: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  influencerCategory: {
    fontSize: 12,
    color: '#8B4513',
    marginBottom: 5,
  },
  statsContainer: {
    flexDirection: 'row',
  },
  statsText: {
    fontSize: 12,
    color: '#666',
    marginRight: 15,
  },
  engagementText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  actionButtons: {
    justifyContent: 'center',
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 15,
    marginBottom: 5,
    minWidth: 100,
    alignItems: 'center',
  },
  viewReelsButton: {
    backgroundColor: '#f0f0f0',
  },
  collabButton: {
    backgroundColor: '#8B4513',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  collabButtonText: {
    color: '#fff',
  },
  trendCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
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
  trendThumbnail: {
    width: '100%',
    height: 200,
  },
  trendContent: {
    padding: 15,
  },
  trendCaption: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  trendHashtags: {
    fontSize: 14,
    color: '#8B4513',
    marginBottom: 10,
  },
  trendStats: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  trendLikes: {
    fontSize: 14,
    color: '#666',
    marginRight: 15,
  },
  trendShares: {
    fontSize: 14,
    color: '#666',
  },
  useIdeaButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  useIdeaButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DiscoverScreen;