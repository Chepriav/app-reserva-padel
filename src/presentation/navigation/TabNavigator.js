import React from 'react';
import { createBottomTabNavigator, BottomTabBar } from '@react-navigation/bottom-tabs';
import { Platform, View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ReservationsScreen from '../screens/ReservationsScreen';
import MatchesScreen from '../screens/MatchesScreen';
import BulletinScreen from '../screens/BulletinScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AdminScreen from '../screens/AdminScreen';
import { colors } from '../../constants/colors';
import { WEB_HEADER_OPTIONS } from '../../constants/layout';
import { useAuth } from '../context/AuthContext';
import { useBulletinCounter, useAdminPendingCount } from '../hooks';
import { AuthorStrip } from '../components/author';

const Tab = createBottomTabNavigator();

// Web (PWA on iPhone): add the home-indicator safe area via CSS env();
// it resolves to 0 on devices without one
const TAB_BAR_SIZE = Platform.select({
  ios: { height: 90, paddingBottom: 30 },
  web: {
    height: 'calc(60px + env(safe-area-inset-bottom, 0px))',
    paddingBottom: 'calc(10px + env(safe-area-inset-bottom, 0px))',
  },
  default: { height: 60, paddingBottom: 10 },
});

export default function TabNavigator() {
  const { user } = useAuth();
  const isAdmin = user?.isAdmin;
  const { totalCount } = useBulletinCounter(user?.id);
  const adminPendingCount = useAdminPendingCount(isAdmin);
  // Narrow phones (e.g. 320 px) with 6 tabs: labels would touch each other
  const { width } = useWindowDimensions();
  const labelFontSize = width < 360 && isAdmin ? 10 : 12;

  return (
    <Tab.Navigator
      tabBar={(props) => (
        <View>
          <AuthorStrip />
          <BottomTabBar {...props} />
        </View>
      )}
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          ...TAB_BAR_SIZE,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: labelFontSize,
          fontWeight: '600',
        },
        ...WEB_HEADER_OPTIONS,
        headerStyle: {
          ...WEB_HEADER_OPTIONS.headerStyle,
          backgroundColor: colors.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 20,
        },
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon name="home" color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Mis Reservas"
        component={ReservationsScreen}
        options={{
          title: 'Mis reservas',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon name="calendar" color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Partidas"
        component={MatchesScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon name="partidas" color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Tablón"
        component={BulletinScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon name="tablon" color={color} size={size} focused={focused} badge={totalCount} />
          ),
        }}
      />
      {isAdmin && (
        <Tab.Screen
          name="Admin"
          component={AdminScreen}
          options={{
            headerShown: false,
            tabBarIcon: ({ color, size, focused }) => (
              <TabIcon name="admin" color={color} size={size} focused={focused} badge={adminPendingCount} />
            ),
          }}
        />
      )}
      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon name="user" color={color} size={size} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Tab icon (Ionicons: filled when active, outline when inactive) with optional badge
const TAB_ICONS = {
  home: 'home',
  calendar: 'calendar',
  partidas: 'tennisball',
  tablon: 'megaphone',
  admin: 'settings',
  user: 'person',
};

const TabIcon = ({ name, color, size, badge, focused }) => {
  const baseName = TAB_ICONS[name] || 'ellipse';
  const iconName = focused ? baseName : `${baseName}-outline`;

  return (
    <View style={styles.iconContainer}>
      <Ionicons name={iconName} size={size || 24} color={color} />
      {badge > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {badge > 99 ? '99+' : badge}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: colors.badgeRojo,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
