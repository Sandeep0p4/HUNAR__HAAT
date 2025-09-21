import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  StatusBar,
  Modal,
  Dimensions,
  Alert,
  Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';

const CreateScreen = ({ navigation, route }) => {
  // Prefilled data if coming from Discover screen
  const prefilledCaption = route.params?.prefilledCaption || '';
  const prefilledHashtags = route.params?.prefilledHashtags || '';
  
  const [selectedImage, setSelectedImage] = useState(null);
  const [caption, setCaption] = useState(prefilledCaption);
  const [hashtags, setHashtags] = useState(prefilledHashtags);
  const [isPreviewVisible, setIsPreviewVisible] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduleDate, setScheduleDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isPosting, setIsPosting] = useState(false);

  // Sample AI suggestions
  const aiSuggestions = [
    {
      caption: "Check out my latest handmade pottery creation! 🏺 Each piece is unique and crafted with love. #ArtisanLife",
      hashtags: "#handmadepottery #artisan #handcrafted #clayart #potterylove #crafts"
    },
    {
      caption: "From clay to masterpiece! This piece took me over 10 hours to create. What do you think? ❤️",
      hashtags: "#pottery #handmade #clay #ceramics #artisansofinstagram #handcrafted"
    },
    {
      caption: "New creation just out of the kiln! The glaze turned out perfectly. Available in my shop now!",
      hashtags: "#potterylife #kiln #glaze #handmadeart #shoplocal #artisans"
    }
  ];

  const handleImageSelect = () => {
    // In a real app, this would open the image picker
    // For demo purposes, we'll use a sample image
    setSelectedImage('https://images.unsplash.com/photo-1630833835852-aa4902568d93?q=80&w=1226&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
  };

  const applySuggestion = (suggestion) => {
    setCaption(suggestion.caption);
    setHashtags(suggestion.hashtags);
  };

  const handlePostNow = () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }

    setIsPosting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsPosting(false);
      
      // Navigate to SuccessScreen with parameters
      navigation.navigate('PostSuccess', { 
        postUrl: 'https://www.instagram.com/p/ABC123/',
        caption: caption,
        hashtags: hashtags
      });
      
    }, 2000);
  };

  const handleSchedule = () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }
    
    setIsScheduling(true);
    setShowDatePicker(true);
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setScheduleDate(selectedDate);
      
      // Simulate scheduling
      setTimeout(() => {
        setIsScheduling(false);
        Alert.alert(
          'Post Scheduled',
          `Your post has been scheduled for ${selectedDate.toLocaleString()}`,
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack()
            }
          ]
        );
      }, 1500);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleString([], {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#8B4513" barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create Post</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Image Upload Section */}
        <View style={styles.uploadSection}>
          {selectedImage ? (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
              <TouchableOpacity 
                style={styles.changeImageButton}
                onPress={handleImageSelect}
              >
                <Text style={styles.changeImageText}>Change Image</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.uploadButton} onPress={handleImageSelect}>
              <Text style={styles.uploadIcon}>+</Text>
              <Text style={styles.uploadText}>Upload Photo/Video</Text>
              <Text style={styles.uploadSubtext}>Or select from gallery</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* AI Suggestions */}
        <View style={styles.suggestionsSection}>
          <Text style={styles.sectionTitle}>AI Suggestions</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.suggestionsContainer}>
            {aiSuggestions.map((suggestion, index) => (
              <TouchableOpacity 
                key={index}
                style={styles.suggestionCard}
                onPress={() => applySuggestion(suggestion)}
              >
                <Text style={styles.suggestionText} numberOfLines={3}>{suggestion.caption}</Text>
                <Text style={styles.suggestionHashtags} numberOfLines={1}>{suggestion.hashtags}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Caption Input */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Caption</Text>
          <TextInput
            style={styles.captionInput}
            placeholder="Write a caption for your post..."
            multiline
            numberOfLines={4}
            value={caption}
            onChangeText={setCaption}
          />
        </View>

        {/* Hashtags Input */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Hashtags</Text>
          <TextInput
            style={styles.hashtagsInput}
            placeholder="#artisan #handmade #craft"
            value={hashtags}
            onChangeText={setHashtags}
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.previewButton]}
            onPress={() => setIsPreviewVisible(true)}
            disabled={!selectedImage}
          >
            <Text style={styles.actionButtonText}>Preview</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.scheduleButton]}
            onPress={handleSchedule}
            disabled={!selectedImage || isPosting}
          >
            <Text style={styles.actionButtonText}>
              {isScheduling ? 'Scheduling...' : 'Schedule'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.postButton]}
            onPress={handlePostNow}
            disabled={!selectedImage || isScheduling}
          >
            <Text style={styles.actionButtonText}>
              {isPosting ? 'Posting...' : 'Post Now'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Preview Modal */}
      <Modal
        visible={isPreviewVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsPreviewVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.previewModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Post Preview</Text>
              <TouchableOpacity onPress={() => setIsPreviewVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <Image source={{ uri: selectedImage }} style={styles.previewImage} />
            <View style={styles.previewCaptionContainer}>
              <Text style={styles.previewCaption}>{caption}</Text>
              <Text style={styles.previewHashtags}>{hashtags}</Text>
            </View>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.postButton, styles.modalPostButton]}
              onPress={handlePostNow}
            >
              <Text style={styles.actionButtonText}>Post Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={scheduleDate}
          mode="datetime"
          display="default"
          onChange={onDateChange}
          minimumDate={new Date()}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#8B4513',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  content: {
    padding: 15,
    paddingBottom: 30,
  },
  uploadSection: {
    marginBottom: 20,
  },
  uploadButton: {
    height: 200,
    borderWidth: 2,
    borderColor: '#8B4513',
    borderStyle: 'dashed',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
  },
  uploadIcon: {
    fontSize: 40,
    color: '#8B4513',
    marginBottom: 10,
  },
  uploadText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 5,
  },
  uploadSubtext: {
    fontSize: 14,
    color: '#666',
  },
  imagePreviewContainer: {
    alignItems: 'center',
  },
  selectedImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  changeImageButton: {
    padding: 10,
    backgroundColor: '#8B4513',
    borderRadius: 5,
  },
  changeImageText: {
    color: '#fff',
    fontWeight: '500',
  },
  suggestionsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  suggestionsContainer: {
    marginHorizontal: -5,
  },
  suggestionCard: {
    width: 200,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  suggestionText: {
    fontSize: 14,
    marginBottom: 8,
  },
  suggestionHashtags: {
    fontSize: 12,
    color: '#8B4513',
  },
  inputSection: {
    marginBottom: 20,
  },
  captionInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  hashtagsInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  previewButton: {
    backgroundColor: '#f0f0f0',
  },
  scheduleButton: {
    backgroundColor: '#5E7CE2',
  },
  postButton: {
    backgroundColor: '#8B4513',
  },
  actionButtonText: {
    color: '#rgba',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  previewModal: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  previewImage: {
    width: '100%',
    height: 300,
  },
  previewCaptionContainer: {
    padding: 15,
  },
  previewCaption: {
    fontSize: 16,
    marginBottom: 10,
  },
  previewHashtags: {
    fontSize: 14,
    color: '#8B4513',
  },
  modalPostButton: {
    margin: 15,
  },
});

export default CreateScreen;