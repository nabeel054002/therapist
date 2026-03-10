import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const EmergencyScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconCircle}>
          <Text style={styles.mainIcon}>❤️</Text>
        </View>

        <Text style={styles.title}>You are not alone.</Text>
        <Text style={styles.subtitle}>Our AI companion and emergency services are here to support you right now.</Text>

        <TouchableOpacity style={styles.emergencyButton} activeOpacity={0.8}>
          <Text style={styles.emergencyButtonText}>Contact Support Now</Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.options}>
          <TouchableOpacity style={styles.optionItem}>
            <Text style={styles.optionEmoji}>🤖</Text>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Talk to AI Crisis Bot</Text>
              <Text style={styles.optionSubtitle}>Immediate, specialized crisis support</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionItem}>
            <Text style={styles.optionEmoji}>📞</Text>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Call 911 / 100</Text>
              <Text style={styles.optionSubtitle}>Direct line to emergency services</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footerNote}>
          <Text style={styles.footerNoteText}>"Your AI companion is here. You are not alone."</Text>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>Cancel and return home</Text>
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
    padding: 30,
    alignItems: 'center',
    paddingTop: 60,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFEBEE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  mainIcon: {
    fontSize: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#D63031',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 17,
    color: '#636E72',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 50,
  },
  emergencyButton: {
    width: '100%',
    backgroundColor: '#D63031',
    padding: 22,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 35,
    width: '100%',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#FAB1A0',
  },
  dividerText: {
    marginHorizontal: 15,
    color: '#FAB1A0',
    fontWeight: 'bold',
  },
  options: {
    width: '100%',
  },
  optionItem: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FAB1A0',
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  optionEmoji: {
    fontSize: 30,
    marginRight: 15,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    color: '#2D3436',
    fontSize: 18,
    fontWeight: '600',
  },
  optionSubtitle: {
    color: '#636E72',
    fontSize: 13,
    marginTop: 2,
  },
  footerNote: {
    marginTop: 40,
    marginBottom: 20,
  },
  footerNoteText: {
    fontSize: 14,
    color: '#D63031',
    fontStyle: 'italic',
    textAlign: 'center',
    opacity: 0.8,
  },
  backButton: {
    padding: 25,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#FAB1A0',
  },
  backText: {
    color: '#636E72',
    fontSize: 16,
    fontWeight: '500',
  }
});

export default EmergencyScreen;
