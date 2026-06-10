import 'react-native-gesture-handler';
import React from 'react';
import { ActivityIndicator, Alert, Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

function LocationScreen() {
  const [permission, setPermission] = React.useState('not requested');
  const [coords, setCoords] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const fetchLocation = React.useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermission(status);

      if (status !== 'granted') {
        setError('Location permission denied. Allow permission to continue.');
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setCoords(position.coords);
    } catch (e) {
      setError(e.message || 'Could not fetch location.');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.screen}> 
      <Text style={styles.title}>Location API</Text>
      <Text style={styles.description}>This tab demonstrates Expo Location API usage.</Text>

      <Text style={styles.label}>Permission: {permission}</Text>

      <Button
        title={loading ? 'Fetching…' : 'Get Current Location'}
        onPress={fetchLocation}
        disabled={loading}
      />

      {loading ? <ActivityIndicator style={styles.loader} /> : null}

      {coords ? (
        <View style={styles.card}>
          <Text style={styles.value}>Latitude: {coords.latitude.toFixed(6)}</Text>
          <Text style={styles.value}>Longitude: {coords.longitude.toFixed(6)}</Text>
          <Text style={styles.value}>Accuracy: ±{Math.round(coords.accuracy ?? 0)} meters</Text>
        </View>
      ) : null}

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </ScrollView>
  );
}

function HapticsScreen() {
  const [status, setStatus] = React.useState('Ready');

  const runHaptics = React.useCallback(async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      setStatus('Impact: heavy');
      await new Promise(resolve => setTimeout(resolve, 200));
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setStatus('Impact + notification success');
    } catch (e) {
      Alert.alert('Haptics error', e.message || 'Could not trigger haptics.');
    }
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>Haptics API</Text>
      <Text style={styles.description}>
        This tab demonstrates Expo Haptics for phone vibration feedback.
      </Text>

      <Button title="Trigger Vibration Pattern" onPress={runHaptics} />
      <View style={styles.card}>
        <Text style={styles.value}>Status: {status}</Text>
      </View>
    </ScrollView>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator screenOptions={{
        tabBarActiveTintColor: '#0a7ea4',
        tabBarInactiveTintColor: '#666',
        headerShown: false,
      }}>
        <Tab.Screen
          name="Location"
          component={LocationScreen}
          options={{ title: 'Location' }}
        />
        <Tab.Screen
          name="Haptics"
          component={HapticsScreen}
          options={{ title: 'Haptics' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    padding: 22,
    justifyContent: 'center',
    backgroundColor: '#f3f6fb',
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0b1220',
  },
  description: {
    fontSize: 16,
    color: '#334155',
    marginBottom: 8,
  },
  label: {
    marginVertical: 8,
    fontWeight: '600',
  },
  loader: {
    marginVertical: 12,
  },
  card: {
    marginTop: 14,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderColor: '#dbeafe',
    borderWidth: 1,
    gap: 6,
  },
  value: {
    color: '#0f172a',
  },
  error: {
    marginTop: 8,
    color: '#b91c1c',
  },
});
