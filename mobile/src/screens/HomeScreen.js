import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good Evening, Friend.</Text>
        <Text style={styles.subGreeting}>How is your heart today?</Text>
      </View>

      <View style={styles.main}>
        <TouchableOpacity
          style={styles.sessionButton}
          onPress={() => navigation.navigate('VoiceSession')}
        >
          <View style={styles.pulseCircle}>
            <Text style={styles.sessionButtonText}>Start Session</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>Daily Reflection</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>Context Store</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.card, styles.emergencyCard]}
          onPress={() => navigation.navigate('Emergency')}
        >
          <Text style={styles.emergencyText}>Emergency</Text>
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
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#A8E6CF', // Sage green
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  sessionButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D3436',
  },
  footer: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    width: '30%',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  cardTitle: {
    fontSize: 12,
    textAlign: 'center',
    color: '#2D3436',
  },
  emergencyCard: {
    backgroundColor: '#FF7675',
  },
  emergencyText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  }
});

export default HomeScreen;
