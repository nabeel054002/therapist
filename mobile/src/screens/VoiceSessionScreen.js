import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Audio } from 'expo-av';
import io from 'socket.io-client';

const VoiceSessionScreen = ({ navigation }) => {
  const [socket, setSocket] = useState(null);
  const waveAnims = useRef([
    new Animated.Value(40),
    new Animated.Value(60),
    new Animated.Value(40),
    new Animated.Value(70),
    new Animated.Value(50),
  ]).current;

  useEffect(() => {
    const newSocket = io('http://localhost:3000');
    setSocket(newSocket);

    // Waveform animation
    const animations = waveAnims.map((anim) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: Math.random() * 100 + 40,
            duration: 500 + Math.random() * 500,
            useNativeDriver: false,
          }),
          Animated.timing(anim, {
            toValue: 40,
            duration: 500 + Math.random() * 500,
            useNativeDriver: false,
          }),
        ])
      );
    });

    Animated.parallel(animations).start();

    return () => {
      newSocket.close();
      animations.forEach(a => a.stop());
    };
  }, []);

  return (
    <LinearGradient colors={['#E1F5FE', '#B3E5FC']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.status}>AI Therapist is listening...</Text>
        </View>

        <View style={styles.waveContainer}>
          <View style={styles.waveform}>
            {waveAnims.map((anim, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.waveBar,
                  { height: anim }
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.controls}>
          <View style={styles.secondaryControls}>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.iconText}>🎙️</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.iconText}>🔇</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.endButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.endButtonText}>End Session</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 30,
    alignItems: 'center',
    marginTop: 20,
  },
  status: {
    fontSize: 20,
    color: '#01579B',
    fontWeight: '500',
    fontStyle: 'italic',
  },
  waveContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 150,
    width: '100%',
  },
  waveBar: {
    width: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    marginHorizontal: 8,
    opacity: 0.8,
  },
  controls: {
    padding: 40,
    paddingBottom: 60,
    alignItems: 'center',
  },
  secondaryControls: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  iconButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  iconText: {
    fontSize: 24,
  },
  endButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 35,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  endButtonText: {
    color: '#D63031',
    fontWeight: 'bold',
    fontSize: 18,
  }
});

export default VoiceSessionScreen;
