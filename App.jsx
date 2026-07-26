import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import Home from './screens/Home';
import Projects from './screens/Projects';
import Skills from './screens/Skills';
import Blog from './screens/Blog';
import Contact from './screens/Contact';
import Article from './screens/Article';
import CertificationsScreen from './screens/Certifications';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#020617',
          height: 70,
          borderTopWidth: 0,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: '#06bed6',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarLabelStyle: {
          fontSize: 11,
          marginBottom: 4,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName = 'home';

          if (route.name === 'Projects') iconName = 'code-slash';
          if (route.name === 'Skills') iconName = 'rocket';
          if (route.name === 'Blog') iconName = 'newspaper';
          if (route.name === 'Certifications') iconName = 'ribbon';
          if (route.name === 'Contact') iconName = 'mail';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Projects" component={Projects} />
      <Tab.Screen name="Skills" component={Skills} />
      <Tab.Screen name="Blog" component={Blog} />
      <Tab.Screen name="Certifications" component={CertificationsScreen} />
      <Tab.Screen name="Contact" component={Contact} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Article" component={Article} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}