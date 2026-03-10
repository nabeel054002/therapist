import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, ActivityIndicator } from 'react-native';

const ContextStoreScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    // Mocking the fetch from backend-ts /api/context/:userId
    setTimeout(() => {
      setSessions([
        { id: 1, date: 'Mar 1, 2025', mood: 'Anxious', emotionIcon: '🌧️', summary: 'User discussed work-related stress and burnout.' },
        { id: 2, date: 'Mar 3, 2025', mood: 'Calm', emotionIcon: '☀️', summary: 'Session focused on grounding techniques and sleep improvement.' },
        { id: 3, date: 'Mar 5, 2025', mood: 'Focused', emotionIcon: '🌱', summary: 'Explored strategies for maintaining productivity while setting boundaries.' }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Context Store</Text>
        <TouchableOpacity style={styles.exportButton}>
          <Text style={styles.exportButtonText}>Export Clinical Summary</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#A8E6CF" />
        </View>
      ) : (
        <ScrollView style={styles.content}>
          {sessions.map((session) => (
            <View key={session.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.dateMood}>
                  <Text style={styles.date}>{session.date}</Text>
                  <Text style={styles.moodIcon}>{session.emotionIcon} {session.mood}</Text>
                </View>
                <TouchableOpacity style={styles.shareButton}>
                  <Text style={styles.shareButtonText}>Share with Therapist</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.summary}>{session.summary}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    marginBottom: 10,
  },
  backButtonText: {
    color: '#636E72',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D3436',
    marginBottom: 15,
  },
  exportButton: {
    backgroundColor: '#A8E6CF',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  exportButtonText: {
    color: '#2D3436',
    fontWeight: '600',
    fontSize: 14,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  dateMood: {
    flex: 1,
  },
  date: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 4,
  },
  moodIcon: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
  },
  shareButton: {
    backgroundColor: '#F0F0F0',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  shareButtonText: {
    fontSize: 12,
    color: '#636E72',
    fontWeight: '500',
  },
  summary: {
    fontSize: 15,
    color: '#2D3436',
    lineHeight: 22,
  },
});

export default ContextStoreScreen;
