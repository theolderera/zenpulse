import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Text, Button, ActivityIndicator, Card, Paragraph } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Mood = 'anxious' | 'tired' | 'stressed' | null;

const MOODS = [
  { id: 'anxious', emoji: '😰', label: 'Anxious' },
  { id: 'tired', emoji: '😴', label: 'Tired' },
  { id: 'stressed', emoji: '🤯', label: 'Stressed' },
] as const;

const MOCK_RESPONSES = {
  anxious: "Breathe in deeply. You are safe in this moment. The future is unwritten, and you have the strength to handle whatever comes your way. Let go of what you cannot control.",
  tired: "It's okay to rest. Your worth is not measured by your productivity. Close your eyes, let your body sink into the earth, and allow yourself to recharge.",
  stressed: "Release the tension in your jaw and drop your shoulders. You are carrying too much. Take it one step at a time, one breath at a time. This too shall pass.",
};

export default function MoodScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedMood, setSelectedMood] = useState<Mood>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const generateAffirmation = () => {
    if (!selectedMood) return;
    
    setIsGenerating(true);
    setResult(null);

    // Mock network request to LLM
    setTimeout(() => {
      setResult(MOCK_RESPONSES[selectedMood]);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="close" size={24} color="#333" />
        </TouchableOpacity>
        <Text variant="titleLarge" style={styles.headerTitle}>AI Mood of the Day</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.subtitle}>How are you feeling right now?</Text>
        
        <View style={styles.moodGrid}>
          {MOODS.map(mood => (
            <TouchableOpacity 
              key={mood.id}
              style={[
                styles.moodCard, 
                selectedMood === mood.id && styles.moodCardSelected
              ]}
              onPress={() => setSelectedMood(mood.id as Mood)}
            >
              <Text style={styles.emoji}>{mood.emoji}</Text>
              <Text style={[
                styles.moodLabel,
                selectedMood === mood.id && styles.moodLabelSelected
              ]}>{mood.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button 
          mode="contained" 
          onPress={generateAffirmation}
          disabled={!selectedMood || isGenerating}
          style={styles.generateBtn}
          contentStyle={{ paddingVertical: 8 }}
        >
          {isGenerating ? 'Analyzing Vibe...' : 'Generate Affirmation'}
        </Button>

        {isGenerating && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#6C63FF" />
            <Text style={styles.loadingText}>Tuning into your frequency...</Text>
          </View>
        )}

        {result && !isGenerating && (
          <Card style={styles.resultCard}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.resultTitle}>Your AI Affirmation</Text>
              <Paragraph style={styles.resultText}>{result}</Paragraph>
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    padding: 24,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  moodGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  moodCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 6,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  moodCardSelected: {
    borderColor: '#6C63FF',
    backgroundColor: 'rgba(108, 99, 255, 0.05)',
  },
  emoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  moodLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  moodLabelSelected: {
    color: '#6C63FF',
  },
  generateBtn: {
    borderRadius: 30,
    backgroundColor: '#6C63FF',
  },
  loadingContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  resultCard: {
    marginTop: 40,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderLeftWidth: 4,
    borderLeftColor: '#FFB86C',
  },
  resultTitle: {
    color: '#6C63FF',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});
