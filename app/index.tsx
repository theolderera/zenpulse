import React from 'react';
import { View, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { Text, Card, Title, Paragraph, Button, useTheme } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSubscription } from '../context/SubscriptionContext';
import { meditations } from './data';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function MeditationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isSubscribed } = useSubscription();
  const theme = useTheme();

  const handlePress = (isPremium: boolean) => {
    if (isPremium && !isSubscribed) {
      router.push('/paywall');
    } else {
      // In a real app we'd open the player
      // router.push('/player');
    }
  };

  const renderItem = ({ item }: { item: typeof meditations[0] }) => {
    const isLocked = item.isPremium && !isSubscribed;

    return (
      <TouchableOpacity onPress={() => handlePress(item.isPremium)} activeOpacity={0.8}>
        <Card style={[styles.card, isLocked && styles.cardLocked]}>
          <Image source={{ uri: item.imageUrl }} style={[styles.image, isLocked && styles.imageLocked]} />
          
          {isLocked && (
            <View style={styles.lockedOverlay}>
              <MaterialCommunityIcons name="lock" size={32} color="#fff" />
            </View>
          )}

          <Card.Content style={styles.cardContent}>
            <Title style={styles.title}>{item.title}</Title>
            <View style={styles.durationRow}>
              <MaterialCommunityIcons name="clock-outline" size={16} color="#666" />
              <Paragraph style={styles.durationText}>{item.duration}</Paragraph>
            </View>
          </Card.Content>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>ZenPulse</Text>
        <Button 
          mode="contained-tonal" 
          icon="creation"
          onPress={() => router.push('/mood')}
          style={styles.aiButton}
        >
          AI Mood
        </Button>
      </View>
      
      {!isSubscribed && (
        <TouchableOpacity style={styles.banner} onPress={() => router.push('/paywall')}>
          <MaterialCommunityIcons name="star" size={20} color="#FFB86C" />
          <Text style={styles.bannerText}>Unlock Premium Meditations</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#FFB86C" />
        </TouchableOpacity>
      )}

      <FlatList
        data={meditations}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#333',
  },
  aiButton: {
    borderRadius: 20,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    marginHorizontal: 20,
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  bannerText: {
    flex: 1,
    marginLeft: 10,
    fontWeight: '600',
    color: '#E65100',
  },
  list: {
    padding: 20,
  },
  card: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 2,
  },
  cardLocked: {
    opacity: 0.8,
  },
  image: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  imageLocked: {
    opacity: 0.5,
  },
  lockedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  durationText: {
    marginLeft: 6,
    color: '#636e72',
    fontSize: 14,
  },
});
