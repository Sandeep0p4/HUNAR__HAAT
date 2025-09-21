import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Switch,
  Modal,
  Alert,
  StatusBar
} from 'react-native';
import { Ionicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
const ArtisanProfileScreen = ({ navigation }) => {
  const [language, setLanguage] = useState('EN');
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [saveSuccessModalVisible, setSaveSuccessModalVisible] = useState(false);
  const [isInstagramConnected, setIsInstagramConnected] = useState(true);
  const [keywords, setKeywords] = useState([
    'handcrafted',
    'pottery',
    'ceramic',
    'artisan',
    'handmade'
  ]);
  const [newKeyword, setNewKeyword] = useState('');
  const [profileData, setProfileData] = useState({
    name: 'Sarah Johnson',
    craft: 'Pottery',
    bio: 'Creating beautiful pottery pieces inspired by nature and traditional techniques. Each piece is handcrafted with care and attention to detail.',
    address: '123 Artisan Street',
    city: 'Portland',
    state: 'Oregon',
    zipcode: '97205'
  });
  const [privacySettings, setPrivacySettings] = useState({
    publicProfile: true,
    showEmail: false,
    showLocation: true
  });

  const craftOptions = [
    'Pottery',
    'Woodworking',
    'Textiles',
    'Jewelry',
    'Glassblowing',
    'Metalworking'
  ];

  const content = {
    EN: {
      title: 'Artisan Profile',
      back: 'Back to Home',
      personalInfo: 'Personal Information',
      keywordsTags: 'Keywords & Tags',
      location: 'Location',
      instagram: 'Instagram Connection',
      languagePref: 'Language Preference',
      privacy: 'Privacy Settings',
      name: 'Full Name',
      craft: 'Craft Specialization',
      bio: 'Bio',
      keywordsDesc: 'Add keywords that describe your craft and style. These help customers find your work.',
      addKeyword: 'Add a keyword',
      connected: 'Connected to Instagram',
      connectDesc: 'Connect your Instagram account to share your creations directly to your profile.',
      connect: 'Connect Instagram',
      disconnect: 'Disconnect',
      english: 'English',
      hindi: 'Hindi',
      publicProfile: 'Public Profile',
      publicDesc: 'Your profile is visible to everyone',
      showEmail: 'Show Email',
      showEmailDesc: 'Allow customers to see your email address',
      showLocation: 'Show Location',
      showLocationDesc: 'Allow customers to see your location',
      logout: 'Logout',
      save: 'Save Changes',
      changePhoto: 'Change Photo',
      logoutConfirm: 'Confirm Logout',
      logoutMessage: 'Are you sure you want to logout from your account?',
      cancel: 'Cancel',
      confirm: 'Logout',
      saveSuccess: 'Changes Saved',
      saveSuccessMessage: 'Your profile changes have been successfully saved.'
    },
    HI: {
      title: 'कलाकार प्रोफाइल',
      back: 'घर पर वापस',
      personalInfo: 'व्यक्तिगत जानकारी',
      keywordsTags: 'कीवर्ड और टैग',
      location: 'स्थान',
      instagram: 'इंस्टाग्राम कनेक्शन',
      languagePref: 'भाषा वरीयता',
      privacy: 'गोपनीयता सेटिंग्स',
      name: 'पूरा नाम',
      craft: 'शिल्प विशेषज्ञता',
      bio: 'बायो',
      keywordsDesc: 'उन कीवर्ड्स को जोड़ें जो आपके शिल्प और शैली का वर्णन करते हैं। ये ग्राहकों को आपके काम को खोजने में मदद करते हैं।',
      addKeyword: 'एक कीवर्ड जोड़ें',
      connected: 'Instagram से जुड़ा हुआ है',
      connectDesc: 'अपनी रचनाओं को सीधे अपने प्रोफाइल पर साझा करने के लिए अपने Instagram अकाउंट को कनेक्ट करें।',
      connect: 'Instagram कनेक्ट करें',
      disconnect: 'डिस्कनेक्ट',
      english: 'अंग्रेज़ी',
      hindi: 'हिंदी',
      publicProfile: 'सार्वजनिक प्रोफाइल',
      publicDesc: 'आपकी प्रोफाइल सभी के लिए दिखाई देती है',
      showEmail: 'ईमेल दिखाएं',
      showEmailDesc: 'ग्राहकों को आपका ईमेल पता देखने की अनुमति दें',
      showLocation: 'स्थान दिखाएं',
      showLocationDesc: 'ग्राहकों को आपका स्थान देखने की अनुमति दें',
      logout: 'लोग आउट',
      save: 'परिवर्तनों को सुरक्षित करें',
      changePhoto: 'फोटो बदलें',
      logoutConfirm: 'लोगआउट की पुष्टि करें',
      logoutMessage: 'क्या आप वाकई अपने अकाउंट से लॉグआउट करना चाहते हैं?',
      cancel: 'रद्द करें',
      confirm: 'लोग आउट',
      saveSuccess: 'परिवर्तन सहेजे गए',
      saveSuccessMessage: 'आपके प्रोफाइल परिवर्तन सफलतापूर्वक सहेजे गए हैं।'
    }
  };

  const langContent = content[language];

  const addKeyword = () => {
    if (newKeyword.trim() !== '') {
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword('');
    }
  };

  const removeKeyword = (index) => {
    const newKeywords = [...keywords];
    newKeywords.splice(index, 1);
    setKeywords(newKeywords);
  };

  const toggleInstagramConnection = () => {
    if (isInstagramConnected) {
      setIsInstagramConnected(false);
    } else {
      Alert.alert(
        'Instagram Connection',
        'Redirecting to Instagram authentication...'
      );
      setIsInstagramConnected(true);
    }
  };

  const togglePrivacySetting = (setting) => {
    setPrivacySettings({
      ...privacySettings,
      [setting]: !privacySettings[setting]
    });
  };

  const handleBackToDashboard = () => {
    // Navigate to Home screen
    navigation.navigate('Home');
  };

  const handleLogout = () => {
    setLogoutModalVisible(false);
    // Navigate to Welcome screen
    navigation.navigate('Welcome');
  };

  const handleSave = () => {
    // Show success modal
    setSaveSuccessModalVisible(true);
    
    // Hide modal after 2 seconds
    setTimeout(() => {
      setSaveSuccessModalVisible(false);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{langContent.title}</Text>
        <TouchableOpacity style={styles.backButton} onPress={handleBackToDashboard}>
          <Ionicons name="arrow-back" size={20} color="#8B4513" />
          <Text style={styles.backButtonText}>{langContent.back}</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.profileContainer}>
          <View style={styles.profileSidebar}>
            <View style={styles.profileCard}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80' }}
                style={styles.profileImage}
              />
              <Text style={styles.profileName}>{profileData.name}</Text>
              <Text style={styles.profileCraft}>{profileData.craft}</Text>
              <View style={styles.profileLocation}>
                <Ionicons name="location" size={16} color="#8B4513" />
                <Text style={styles.locationText}>Portland, Oregon</Text>
              </View>
              <View style={styles.rating}>
                <View style={styles.stars}>
                  {[1, 2, 3, 4].map((i) => (
                    <Ionicons key={i} name="star" size={16} color="#FF9800" />
                  ))}
                  <Ionicons name="star-half" size={16} color="#FF9800" />
                </View>
                <Text style={styles.ratingText}>4.5/5</Text>
              </View>
              <TouchableOpacity style={styles.editPhotoButton}>
                <Ionicons name="camera" size={16} color="#666" />
                <Text style={styles.editPhotoText}>{langContent.changePhoto}</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.profileContent}>
            {/* Personal Information */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{langContent.personalInfo}</Text>
                <TouchableOpacity style={styles.editButton}>
                  <Ionicons name="create" size={16} color="#8B4513" />
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>{langContent.name}</Text>
                <TextInput
                  style={styles.formControl}
                  value={profileData.name}
                  onChangeText={(text) => setProfileData({...profileData, name: text})}
                />
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>{langContent.craft}</Text>
                <View style={styles.picker}>
                  <Text style={styles.pickerText}>{profileData.craft}</Text>
                  <Ionicons name="chevron-down" size={20} color="#666" />
                </View>
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>{langContent.bio}</Text>
                <TextInput
                  style={[styles.formControl, styles.textArea]}
                  multiline={true}
                  numberOfLines={4}
                  value={profileData.bio}
                  onChangeText={(text) => setProfileData({...profileData, bio: text})}
                />
              </View>
            </View>
            
            {/* Keywords & Tags */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{langContent.keywordsTags}</Text>
                <TouchableOpacity style={styles.editButton}>
                  <Ionicons name="create" size={16} color="#8B4513" />
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
              
              <Text style={styles.description}>{langContent.keywordsDesc}</Text>
              
              <View style={styles.keywordsContainer}>
                {keywords.map((keyword, index) => (
                  <View key={index} style={styles.keyword}>
                    <Text style={styles.keywordText}>{keyword}</Text>
                    <TouchableOpacity onPress={() => removeKeyword(index)}>
                      <Ionicons name="close" size={16} color="#999" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
              
              <View style={styles.keywordInputContainer}>
                <TextInput
                  style={styles.keywordInput}
                  value={newKeyword}
                  onChangeText={setNewKeyword}
                  placeholder={langContent.addKeyword}
                />
                <TouchableOpacity style={styles.addKeywordButton} onPress={addKeyword}>
                  <Text style={styles.addKeywordText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            {/* Location */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{langContent.location}</Text>
                <TouchableOpacity style={styles.editButton}>
                  <Ionicons name="create" size={16} color="#8B4513" />
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Address</Text>
                <TextInput
                  style={styles.formControl}
                  value={profileData.address}
                  onChangeText={(text) => setProfileData({...profileData, address: text})}
                />
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>City</Text>
                <TextInput
                  style={styles.formControl}
                  value={profileData.city}
                  onChangeText={(text) => setProfileData({...profileData, city: text})}
                />
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>State</Text>
                <TextInput
                  style={styles.formControl}
                  value={profileData.state}
                  onChangeText={(text) => setProfileData({...profileData, state: text})}
                />
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>ZIP Code</Text>
                <TextInput
                  style={styles.formControl}
                  value={profileData.zipcode}
                  onChangeText={(text) => setProfileData({...profileData, zipcode: text})}
                  keyboardType="numeric"
                />
              </View>
            </View>
            
            {/* Instagram Connection */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{langContent.instagram}</Text>
              </View>
              
              {isInstagramConnected ? (
                <View style={styles.instagramConnection}>
                  <View style={styles.instagramInfo}>
                    <View style={styles.instagramIcon}>
                      <FontAwesome name="instagram" size={18} color="white" />
                    </View>
                    <View>
                      <Text style={styles.instagramTitle}>{langContent.connected}</Text>
                      <Text style={styles.instagramHandle}>@sarahpottery</Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    style={styles.disconnectButton}
                    onPress={toggleInstagramConnection}
                  >
                    <Text style={styles.disconnectText}>{langContent.disconnect}</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
              
              <Text style={styles.description}>{langContent.connectDesc}</Text>
              
              {!isInstagramConnected && (
                <TouchableOpacity 
                  style={styles.connectButton}
                  onPress={toggleInstagramConnection}
                >
                  <FontAwesome name="instagram" size={16} color="white" />
                  <Text style={styles.connectText}>{langContent.connect}</Text>
                </TouchableOpacity>
              )}
            </View>
            
            {/* Language Preference */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{langContent.languagePref}</Text>
              </View>
              
              <View style={styles.languageOptions}>
                <TouchableOpacity 
                  style={[styles.languageOption, language === 'EN' && styles.languageOptionSelected]}
                  onPress={() => setLanguage('EN')}
                >
                  <Ionicons name="language" size={24} color="#8B4513" />
                  <Text style={styles.languageName}>{langContent.english}</Text>
                  <Text style={styles.languageCode}>EN</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.languageOption, language === 'HI' && styles.languageOptionSelected]}
                  onPress={() => setLanguage('HI')}
                >
                  <Ionicons name="language" size={24} color="#8B4513" />
                  <Text style={styles.languageName}>{langContent.hindi}</Text>
                  <Text style={styles.languageCode}>HI</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            {/* Privacy Settings */}
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{langContent.privacy}</Text>
              </View>
              
              <View style={styles.privacyOption}>
                <View>
                  <Text style={styles.privacyTitle}>{langContent.publicProfile}</Text>
                  <Text style={styles.privacyDesc}>{langContent.publicDesc}</Text>
                </View>
                <Switch
                  value={privacySettings.publicProfile}
                  onValueChange={() => togglePrivacySetting('publicProfile')}
                  thumbColor={privacySettings.publicProfile ? "#8B4513" : "#f4f3f4"}
                  trackColor={{ false: "#767577", true: "#e0c9b9" }}
                />
              </View>
              
              <View style={styles.privacyOption}>
                <View>
                  <Text style={styles.privacyTitle}>{langContent.showEmail}</Text>
                  <Text style={styles.privacyDesc}>{langContent.showEmailDesc}</Text>
                </View>
                <Switch
                  value={privacySettings.showEmail}
                  onValueChange={() => togglePrivacySetting('showEmail')}
                  thumbColor={privacySettings.showEmail ? "#8B4513" : "#f4f3f4"}
                  trackColor={{ false: "#767577", true: "#e0c9b9" }}
                />
              </View>
              
              <View style={styles.privacyOption}>
                <View>
                  <Text style={styles.privacyTitle}>{langContent.showLocation}</Text>
                  <Text style={styles.privacyDesc}>{langContent.showLocationDesc}</Text>
                </View>
                <Switch
                  value={privacySettings.showLocation}
                  onValueChange={() => togglePrivacySetting('showLocation')}
                  thumbColor={privacySettings.showLocation ? "#8B4513" : "#f4f3f4"}
                  trackColor={{ false: "#767577", true: "#e0c9b9" }}
                />
              </View>
            </View>
            
            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.logoutButton}
                onPress={() => setLogoutModalVisible(true)}
              >
                <Ionicons name="log-out" size={16} color="#e74c3c" />
                <Text style={styles.logoutText}>{langContent.logout}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Ionicons name="save" size={16} color="white" />
                <Text style={styles.saveText}>{langContent.save}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Logout Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={logoutModalVisible}
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{langContent.logoutConfirm}</Text>
              <TouchableOpacity onPress={() => setLogoutModalVisible(false)}>
                <Ionicons name="close" size={24} color="#999" />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalMessage}>{langContent.logoutMessage}</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.modalCancel}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>{langContent.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.modalConfirm}
                onPress={handleLogout}
              >
                <Text style={styles.modalConfirmText}>{langContent.confirm}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Save Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={saveSuccessModalVisible}
        onRequestClose={() => setSaveSuccessModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, styles.saveSuccessModal]}>
            <View style={styles.saveSuccessHeader}>
              <Ionicons name="checkmark-circle" size={48} color="#4CAF50" />
              <Text style={styles.saveSuccessTitle}>{langContent.saveSuccess}</Text>
            </View>
            <Text style={styles.saveSuccessMessage}>{langContent.saveSuccessMessage}</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#8B4513',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#8B4513',
    fontWeight: '500',
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
  },
  profileContainer: {
    padding: 20,
  },
  profileSidebar: {
    marginBottom: 20,
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 5,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#f0f0f0',
    marginBottom: 15,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 5,
  },
  profileCraft: {
    color: '#8B4513',
    fontWeight: '500',
    marginBottom: 15,
  },
  profileLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  locationText: {
    color: '#666',
    marginLeft: 8,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stars: {
    flexDirection: 'row',
    marginRight: 10,
  },
  ratingText: {
    color: '#666',
  },
  editPhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  editPhotoText: {
    color: '#666',
    fontWeight: '500',
    marginLeft: 8,
  },
  profileContent: {
    marginBottom: 30,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B4513',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#8B4513',
    fontWeight: '500',
    marginLeft: 5,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    fontWeight: '500',
    color: '#555',
  },
  formControl: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  picker: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
  },
  pickerText: {
    fontSize: 16,
    color: '#333',
  },
  description: {
    color: '#666',
    marginBottom: 15,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  keyword: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  keywordText: {
    fontSize: 14,
    marginRight: 8,
  },
  keywordInputContainer: {
    flexDirection: 'row',
  },
  keywordInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    padding: 10,
    fontSize: 14,
  },
  addKeywordButton: {
    backgroundColor: '#8B4513',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  addKeywordText: {
    color: 'white',
    fontWeight: '500',
  },
  instagramConnection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  instagramInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  instagramIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#405DE6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  instagramTitle: {
    fontWeight: '500',
    marginBottom: 2,
  },
  instagramHandle: {
    color: '#666',
  },
  disconnectButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  disconnectText: {
    color: '#666',
    fontWeight: '500',
  },
  connectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#405DE6',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  connectText: {
    color: 'white',
    fontWeight: '500',
    marginLeft: 8,
  },
  languageOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  languageOption: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    borderWidth: 2,
    borderColor: '#f0f0f0',
    borderRadius: 8,
    marginHorizontal: 5,
  },
  languageOptionSelected: {
    borderColor: '#8B4513',
    backgroundColor: 'rgba(139, 69, 19, 0.05)',
  },
  languageName: {
    fontWeight: '500',
    marginTop: 10,
    marginBottom: 5,
  },
  languageCode: {
    color: '#666',
  },
  privacyOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  privacyTitle: {
    fontWeight: '500',
    marginBottom: 2,
  },
  privacyDesc: {
    color: '#666',
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  logoutButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 15,
    marginRight: 10,
  },
  logoutText: {
    color: '#e74c3c',
    fontWeight: '500',
    marginLeft: 8,
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B4513',
    borderRadius: 8,
    padding: 15,
    marginLeft: 10,
  },
  saveText: {
    color: 'white',
    fontWeight: '500',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 25,
    width: '90%',
    maxWidth: 500,
  },
  saveSuccessModal: {
    alignItems: 'center',
  },
  saveSuccessHeader: {
    alignItems: 'center',
    marginBottom: 15,
  },
  saveSuccessTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#4CAF50',
    marginTop: 10,
  },
  saveSuccessMessage: {
    color: '#666',
    textAlign: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#8B4513',
  },
  modalMessage: {
    color: '#666',
    marginBottom: 25,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalCancel: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 15,
  },
  modalCancelText: {
    color: '#666',
    fontWeight: '500',
  },
  modalConfirm: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#e74c3c',
  },
  modalConfirmText: {
    color: 'white',
    fontWeight: '500',
  },
});

export default ArtisanProfileScreen;