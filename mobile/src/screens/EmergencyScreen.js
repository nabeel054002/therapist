import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const EmergencyScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>You are not alone.</Text>
        <Text style={styles.subtitle}>Help is one tap away.</Text>

        <TouchableOpacity style={styles.emergencyButton}>
          <Text style={styles.emergencyButtonText}>Contact Support Now</Text>
        </TouchableOpacity>

        <View style={styles.options}>
          <TouchableOpacity style={styles.optionItem}>
            <Text style={styles.optionText}>Talk to AI Crisis Bot</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionItem}>
            <Text style={styles.optionText}>Call 911 / 100</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>Cancel</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F5', // Soft coral/red tint
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D63031',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#636E72',
    marginTop: 10,
    marginBottom: 50,
  },
  emergencyButton: {
    width: '100%',
    backgroundColor: '#D63031',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  options: {
    width: '100%',
  },
  optionItem: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#FAB1A0',
    alignItems: 'center',
  },
  optionText: {
    color: '#2D3436',
    fontSize: 16,
  },
  backButton: {
    padding: 30,
    alignItems: 'center',
  },
  backText: {
    color: '#636E72',
    fontSize: 16,
  }
});

export default EmergencyScreen;
