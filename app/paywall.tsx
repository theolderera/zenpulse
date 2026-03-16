import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { Text, Title, Paragraph, Button, useTheme } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSubscription } from '../context/SubscriptionContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const features = [
  'Unlimited guided meditations',
  'Offline listening mode',
  'Advanced progress tracking',
  'Personalized daily paths',
  'Ad-free experience',
];

export default function PaywallScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setSubscribed } = useSubscription();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  const handleSubscribe = () => {
    setSubscribed(true);
    router.back();
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?auto=format&fit=crop&w=800&q=80' }} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        <View style={[styles.header, { marginTop: insets.top + 10 }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <MaterialCommunityIcons name="close" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text variant="displaySmall" style={styles.title}>Unlock Your Zen</Text>
          <Paragraph style={styles.subtitle}>Choose a Premium plan to access all meditations and exclusive AI features.</Paragraph>

          <View style={styles.featuresBox}>
            {features.map((feature, idx) => (
              <View key={idx} style={styles.featureRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#FFD700" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>

          <View style={styles.plansContainer}>
            <TouchableOpacity 
              style={[styles.planCard, selectedPlan === 'monthly' && styles.planSelected]} 
              onPress={() => setSelectedPlan('monthly')}
            >
              <Text style={styles.planTitle}>Monthly</Text>
              <Text style={styles.planPrice}>$9.99<Text style={styles.planSub}>/mo</Text></Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.planCard, selectedPlan === 'yearly' && styles.planSelected, styles.planYearly]} 
              onPress={() => setSelectedPlan('yearly')}
            >
              <View style={styles.badge}><Text style={styles.badgeText}>Best Value - Save 50%</Text></View>
              <Text style={styles.planTitle}>Yearly</Text>
              <Text style={styles.planPrice}>$59.99<Text style={styles.planSub}>/yr</Text></Text>
              <Text style={styles.planEquiv}>Just $4.99/mo</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
          <Button 
            mode="contained" 
            style={styles.ctaButton} 
            contentStyle={styles.ctaButtonContent}
            labelStyle={styles.ctaLabel}
            onPress={handleSubscribe}
          >
            Try for Free (Mock Purchase)
          </Button>
          <Text style={styles.disclaimer}>
            Cancel anytime. By subscribing you agree to our Terms and Privacy Policy.
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(25, 30, 60, 0.8)', // Dark premium tint
  },
  header: {
    paddingHorizontal: 20,
    alignItems: 'flex-end',
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    color: '#FFF',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: '#E0E0E0',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 30,
    lineHeight: 24,
  },
  featuresBox: {
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureText: {
    color: '#FFF',
    fontSize: 16,
    marginLeft: 12,
  },
  plansContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  planCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    position: 'relative',
  },
  planSelected: {
    borderColor: '#FFD700',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
  },
  planYearly: {
    transform: [{ scale: 1.05 }],
  },
  badge: {
    position: 'absolute',
    top: -12,
    backgroundColor: '#FFD700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  planTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 8,
  },
  planPrice: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  planSub: {
    fontSize: 14,
    fontWeight: 'normal',
    color: '#CCC',
  },
  planEquiv: {
    color: '#FFD700',
    fontSize: 12,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  ctaButton: {
    backgroundColor: '#FFB86C',
    borderRadius: 30,
    marginBottom: 16,
  },
  ctaButtonContent: {
    paddingVertical: 10,
  },
  ctaLabel: {
    fontSize: 18,
    color: '#1a1a2e',
    fontWeight: 'bold',
  },
  disclaimer: {
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
    fontSize: 11,
  },
});
