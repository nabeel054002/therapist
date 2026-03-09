import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Audio } from 'expo-av';
import io from 'socket.io-client';

const VoiceSessionScreen = ({ navigation }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:3000');
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  const startRecording = async () => {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
      // Logic for recording and emitting chunks via socket...
      console.log('Recording started');
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.status}>AI Therapist is listening...</Text>
      </View>

      <View style={styles.waveContainer}>
        {/* Placeholder for fluid waveform animation */}
        <View style={styles.waveformPlaceholder} />
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.endButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.endButtonText}>End Session</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E1F5FE', // Soft blue
  },
  header: {
    padding: 30,
    alignItems: 'center',
  },
  status: {
    fontSize: 18,
    color: '#01579B',
    fontStyle: 'italic',
  },
  waveContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveformPlaceholder: {
    width: '80%',
    height: 150,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 75,
  },
  controls: {
    padding: 40,
    alignItems: 'center',
  },
  endButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3,
  },
  endButtonText: {
    color: '#D63031',
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default VoiceSessionScreen;
