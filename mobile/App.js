import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import VoiceSessionScreen from './src/screens/VoiceSessionScreen';
import EmergencyScreen from './src/screens/EmergencyScreen';
import ContextStoreScreen from './src/screens/ContextStoreScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="VoiceSession" component={VoiceSessionScreen} />
        <Stack.Screen name="Emergency" component={EmergencyScreen} />
        <Stack.Screen name="ContextStore" component={ContextStoreScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
