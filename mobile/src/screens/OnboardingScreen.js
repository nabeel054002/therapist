import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const OnboardingScreen = ({ navigation }) => {
  const [selectedChips, setSelectedChips] = useState([]);

  const chips = ['Anxiety', 'Depression', 'Daily Stress', 'Seeking Growth'];

  const toggleChip = (chip) => {
    if (selectedChips.includes(chip)) {
      setSelectedChips(selectedChips.filter((c) => c !== chip));
    } else {
      setSelectedChips([...selectedChips, chip]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>What brings you here today?</Text>

        <View style={styles.chipContainer}>
          {chips.map((chip) => (
            <TouchableOpacity
              key={chip}
              style={[
                styles.chip,
                selectedChips.includes(chip) && styles.selectedChip
              ]}
              onPress={() => toggleChip(chip)}
            >
              <Text style={[
                styles.chipText,
                selectedChips.includes(chip) && styles.selectedChipText
              ]}>
                {chip}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.nextButtonText}>Next</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0', // Calming cream
    paddingHorizontal: 20,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginTop: 20,
    width: '100%',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#A8E6CF', // Sage green
    borderRadius: 3,
    width: '20%',
  },
  content: {
    flex: 1,
    marginTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 40,
    lineHeight: 36,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginRight: 10,
    marginBottom: 15,
  },
  selectedChip: {
    backgroundColor: '#A8E6CF',
    borderColor: '#A8E6CF',
  },
  chipText: {
    fontSize: 16,
    color: '#636E72',
  },
  selectedChipText: {
    color: '#2D3436',
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#2D3436',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default OnboardingScreen;
