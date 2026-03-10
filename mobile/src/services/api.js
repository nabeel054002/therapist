const BASE_URL = 'http://localhost:3000/api';

export const fetchUserContext = async (userId) => {
  try {
    const response = await fetch(`${BASE_URL}/context/${userId}`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('Error fetching context:', error);
    // Return mock data if backend is not reachable
    return {
      userId,
      recentSessions: [
        { date: '2025-03-01', mood: 'Anxious', summary: 'User discussed work-related stress and burnout.' },
        { date: '2025-03-03', mood: 'Calm', summary: 'Session focused on grounding techniques and sleep improvement.' }
      ],
      riskScore: 0.2
    };
  }
};

export const triggerEmergencyRelay = async (data) => {
  try {
    const response = await fetch(`${BASE_URL}/emergency/dispatch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('Error triggering emergency relay:', error);
    return { status: 'Error', message: error.message };
  }
};
