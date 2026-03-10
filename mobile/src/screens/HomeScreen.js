import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Animated } from 'react-native';

const HomeScreen = ({ navigation }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good Evening, Friend.</Text>
        <Text style={styles.subGreeting}>How is your heart today?</Text>
      </View>

      <View style={styles.main}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('VoiceSession')}
        >
          <Animated.View style={[
            styles.sessionButton,
            { transform: [{ scale: pulseAnim }] }
          ]}>
            <Text style={styles.sessionButtonText}>Start Session</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <View style={styles.cardRow}>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardEmoji}>🧘</Text>
            <Text style={styles.cardTitle}>Daily Reflection</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardEmoji}>🌊</Text>
            <Text style={styles.cardTitle}>Grounding Exercise</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ContextStore')}
          >
            <Text style={styles.cardEmoji}>📚</Text>
            <Text style={styles.cardTitle}>My Context Store</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.emergencyBar}
          onPress={() => navigation.navigate('Emergency')}
        >
          <Text style={styles.emergencyText}>Crisis Support</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0', // Calming cream
  },
  header: {
    padding: 30,
    marginTop: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '600',
    color: '#2D3436',
  },
  subGreeting: {
    fontSize: 18,
    color: '#636E72',
    marginTop: 10,
  },
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sessionButton: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#A8E6CF', // Sage green
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
  },
  sessionButtonText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2D3436',
  },
  footer: {
    padding: 20,
    paddingBottom: 40,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 20,
    width: '31%',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cardEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    color: '#2D3436',
  },
  emergencyBar: {
    backgroundColor: '#FF7675',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  }
});

export default HomeScreen;
