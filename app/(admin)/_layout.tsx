import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../../constants/firebase';

export default function AdminLayout() {
  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: '#3B82F6',
        drawerInactiveTintColor: '#6B7280',
        headerRight: () => (
          <TouchableOpacity onPress={() => signOut(auth)} style={{ marginRight: 15 }}>
            <Ionicons name="log-out-outline" size={24} color="#111827" />
          </TouchableOpacity>
        ),
      }}>
      
      <Drawer.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'speedometer' : 'speedometer-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="user-management"
        options={{
          title: 'User Management',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'people' : 'people-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="reference-data"
        options={{
          title: 'Reference Data',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'list' : 'list-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="all-interventions"
        options={{
          title: 'All Interventions',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'medical' : 'medical-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="my-interventions"
        options={{
          title: 'My Interventions',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="system-analytics"
        options={{
          title: 'System Analytics',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'analytics' : 'analytics-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="leaderboard"
        options={{
          title: 'Leaderboard',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'trophy' : 'trophy-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="my-favorites"
        options={{
          title: 'My Favorites',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'star' : 'star-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="my-profile"
        options={{
          title: 'My Profile',
          drawerIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} size={size} color={focused ? '#3B82F6' : '#6B7280'} />
          ),
        }}
      />
    </Drawer>
  );
}