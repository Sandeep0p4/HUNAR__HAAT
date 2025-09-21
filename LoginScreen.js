import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';

const LoginScreen = ({ navigation }) => {
  const [loginMethod, setLoginMethod] = useState('phone'); // 'phone' or 'email'
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  
  const otpInputs = useRef([]);

  const handleSendOtp = async () => {
    if ((loginMethod === 'phone' && !phone) || (loginMethod === 'email' && !email)) {
      Alert.alert('Error', `Please enter your ${loginMethod}`);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call to send OTP
    setTimeout(() => {
      setIsLoading(false);
      setIsOtpSent(true);
      setCountdown(30); // 30 seconds countdown
      
      // Start countdown timer
      const interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      Alert.alert('OTP Sent', `OTP has been sent to your ${loginMethod}`);
    }, 1500);
  };

  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto focus to next input
    if (value && index < 5) {
      otpInputs.current[index + 1].focus();
    }
    
    // If all OTP fields are filled, verify automatically
    if (newOtp.every(digit => digit !== '') && index === 5) {
      verifyOtp(newOtp.join(''));
    }
  };

  const handleOtpKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1].focus();
    }
  };

  const verifyOtp = async (otpCode) => {
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit OTP');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        'Success', 
        'Logged in successfully!',
        [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
      );
    }, 1500);
  };

  const resendOtp = () => {
    if (countdown > 0) return;
    
    setOtp(['', '', '', '', '', '']);
    setIsOtpSent(false);
    handleSendOtp();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>HH</Text>
          </View>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your Hunar Haat account</Text>
        </View>

        <View style={styles.formContainer}>
          {/* Login Method Toggle */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity 
              style={[styles.toggleButton, loginMethod === 'phone' && styles.activeToggle]}
              onPress={() => setLoginMethod('phone')}
            >
              <Text style={[styles.toggleText, loginMethod === 'phone' && styles.activeToggleText]}>
                Phone
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleButton, loginMethod === 'email' && styles.activeToggle]}
              onPress={() => setLoginMethod('email')}
            >
              <Text style={[styles.toggleText, loginMethod === 'email' && styles.activeToggleText]}>
                Email
              </Text>
            </TouchableOpacity>
          </View>

          {/* Phone/Email Input */}
          {!isOtpSent ? (
            <>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>
                  {loginMethod === 'phone' ? 'Phone Number' : 'Email Address'} *
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder={loginMethod === 'phone' ? 'Enter your phone number' : 'Enter your email'}
                  keyboardType={loginMethod === 'phone' ? 'phone-pad' : 'email-address'}
                  value={loginMethod === 'phone' ? phone : email}
                  onChangeText={loginMethod === 'phone' ? setPhone : setEmail}
                />
              </View>

              <TouchableOpacity 
                style={[styles.sendOtpButton, isLoading && styles.disabledButton]}
                onPress={handleSendOtp}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.sendOtpText}>Send OTP</Text>
                )}
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* OTP Input */}
              <View style={styles.otpContainer}>
                <Text style={styles.label}>Enter OTP *</Text>
                <View style={styles.otpInputsContainer}>
                  {otp.map((digit, index) => (
                    <TextInput
                      key={index}
                      style={styles.otpInput}
                      keyboardType="number-pad"
                      maxLength={1}
                      value={digit}
                      onChangeText={(value) => handleOtpChange(value, index)}
                      onKeyPress={(e) => handleOtpKeyPress(e, index)}
                      ref={(ref) => (otpInputs.current[index] = ref)}
                    />
                  ))}
                </View>
                
                <TouchableOpacity onPress={resendOtp} disabled={countdown > 0}>
                  <Text style={[styles.resendText, countdown > 0 && styles.resendDisabled]}>
                    {countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend OTP'}
                  </Text>
                </TouchableOpacity>
              </View>

              {isLoading && (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#8B4513" />
                  <Text style={styles.loadingText}>Verifying OTP...</Text>
                </View>
              )}
            </>
          )}

          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => {
              if (isOtpSent) {
                setIsOtpSent(false);
                setOtp(['', '', '', '', '', '']);
              } else {
                navigation.goBack();
              }
            }}
          >
            <Text style={styles.backButtonText}>
              {isOtpSent ? 'Change Phone/Email' : 'Back to Welcome'}
            </Text>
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
    marginBottom: 40,
    marginTop: 20,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#8B4513',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  logoText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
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
    textAlign: 'center',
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
  toggleContainer: {
    flexDirection: 'row',
    marginBottom: 25,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 5,
  },
  toggleButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: '#8B4513',
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeToggleText: {
    color: '#fff',
  },
  inputContainer: {
    marginBottom: 20,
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
    fontSize: 16,
  },
  sendOtpButton: {
    backgroundColor: '#8B4513',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  sendOtpText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  otpContainer: {
    marginBottom: 20,
  },
  otpInputsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },
  resendText: {
    textAlign: 'center',
    color: '#8B4513',
    fontSize: 14,
    fontWeight: '600',
  },
  resendDisabled: {
    color: '#ccc',
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  backButton: {
    padding: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#8B4513',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default LoginScreen;